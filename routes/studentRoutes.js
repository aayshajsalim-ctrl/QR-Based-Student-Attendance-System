import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import { Student, Subject, Session, Attendance, Leave } from "../models/index.js";

const router = express.Router();

// Configure multer for file upload
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|pdf/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    if (extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images and PDF files are allowed!'));
    }
  }
});

// Middleware to verify student token
const verifyStudent = (req, res, next) => {
  const token = req.cookies.studentToken;
  if (!token) return res.redirect("/student/login");
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "student_secret");
    req.student = decoded;
    next();
  } catch (err) {
    res.redirect("/student/login");
  }
};

// Student login page
router.get("/login", (req, res) => {
  res.render("student/login");
});

// Student login
router.post("/login", async (req, res) => {
  const { name, password } = req.body;
  
  try {
    // Allow lookup by name OR rollNo OR registerNumber
    const student = await Student.findOne({
      $or: [
        { name },
        { rollNo: name },
        { registerNumber: name }
      ]
    });
    if (!student) {
      return res.render("student/login", { error: "Student not found" });
    }
    
    // Password must equal student's registration number
    if (password === student.registerNumber) {
      const token = jwt.sign({ 
        id: student._id, 
        name: student.name, 
        rollNo: student.rollNo 
      }, process.env.JWT_SECRET || "student_secret", { expiresIn: "24h" });
      
      res.cookie("studentToken", token, { httpOnly: true, sameSite: 'lax' });
      res.redirect("/student/dashboard");
    } else {
      res.render("student/login", { error: "Invalid password" });
    }
  } catch (error) {
    res.render("student/login", { error: "Login failed" });
  }
});

// Student dashboard
router.get("/dashboard", verifyStudent, async (req, res) => {
  const student = await Student.findById(req.student.id);
  const attendanceRecords = await Attendance.find({ student: req.student.id })
    .sort({ timestamp: -1 });
  
  // Get session details for each attendance record
  const recordsWithSessions = await Promise.all(
    attendanceRecords.map(async (record) => {
      const session = await Session.findOne({ sessionId: record.sessionId });
      return {
        ...record.toObject(),
        session: session || { title: 'Unknown Session', startTime: record.timestamp, endTime: record.timestamp }
      };
    })
  );
  
  // Calculate attendance percentage by subject
  const subjects = await Subject.find();
  const attendanceStats = await Promise.all(
    subjects.map(async (subject) => {
      // Total periods conducted for this subject
      const subjectSessions = await Session.find({ subjectCode: subject.code });
      const totalPeriods = subjectSessions.reduce((sum, session) => sum + (session.periods || 1), 0);
      
      // Periods attended by this student
      const studentAttendance = await Attendance.find({ 
        student: req.student.id, 
        subjectCode: subject.code 
      });
      const attendedPeriods = studentAttendance.reduce((sum, att) => sum + (att.periods || 1), 0);
      
      const percentage = totalPeriods > 0 ? ((attendedPeriods / totalPeriods) * 100).toFixed(2) : 0;
      
      return {
        code: subject.code,
        name: subject.name,
        type: subject.type,
        totalPeriods,
        attendedPeriods,
        percentage
      };
    })
  );
    
  res.render("student/dashboard", { student, attendanceRecords: recordsWithSessions, attendanceStats });
});

// QR scan page
router.get("/scan", async (req, res) => {
  const { sessionId, token } = req.query;
  
  // If user opened scanner from dashboard without params, just show scanner
  if (!sessionId || !token) {
    return res.render("student/scan", { sessionId: "", session: null });
  }
  
  // If params present (e.g., direct link/QR URL), validate session window and token
  const session = await Session.findOne({ sessionId });
  if (!session) return res.status(404).send("Invalid session");
  if (session.token !== token) return res.status(403).send("Invalid token");
  const now = new Date();
  if (now < session.startTime || now > session.endTime) {
    return res.status(403).send("Session is closed");
  }
  return res.render("student/scan", { sessionId, session });
});

// Mark attendance
router.post("/mark-attendance", verifyStudent, async (req, res) => {
  const { sessionId } = req.body;
  const session = await Session.findOne({ sessionId });
  
  if (!session) return res.status(404).json({ error: "Invalid session" });
  
  const now = new Date();
  if (now < session.startTime || now > session.endTime) {
    return res.status(403).json({ error: "Session is closed" });
  }

  try {
    await Attendance.create({ 
      sessionId, 
      student: req.student.id, 
      studentId: req.student.rollNo,
      studentName: req.student.name,
      subjectCode: session.subjectCode,
      subjectName: session.subjectName,
      periods: session.periods || 1
    });
    res.json({ success: true, message: `Attendance marked successfully! ${session.periods} period(s) recorded.` });
  } catch (error) {
    if (error.code === 11000) {
      res.json({ success: false, message: "You have already marked attendance for this session." });
    } else {
      res.status(500).json({ success: false, message: "Error marking attendance" });
    }
  }
});

// View profile
router.get("/profile", verifyStudent, async (req, res) => {
  const student = await Student.findById(req.student.id);
  res.render("student/profile", { student });
});

// Leave application page
router.get("/leave", verifyStudent, async (req, res) => {
  const student = await Student.findById(req.student.id);
  const leaves = await Leave.find({ student: req.student.id }).sort({ createdAt: -1 });
  res.render("student/leave", { student, leaves });
});

// Submit leave application
router.post("/leave/apply", verifyStudent, upload.single('certificate'), async (req, res) => {
  const { startDate, endDate, reason, leaveType } = req.body;
  
  try {
    // Convert file to base64 if uploaded
    let certificateData = null;
    if (req.file) {
      certificateData = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
    }
    
    const leave = await Leave.create({
      student: req.student.id,
      studentId: req.student.rollNo,
      studentName: req.student.name,
      startDate,
      endDate,
      reason,
      leaveType,
      certificate: certificateData
    });
    
    res.redirect("/student/leave?success=true");
  } catch (error) {
    console.error("Error applying leave:", error);
    res.redirect("/student/leave?error=true");
  }
});

// Logout
router.get("/logout", (req, res) => {
  res.clearCookie("studentToken");
  res.redirect("/student/login");
});

export default router;
