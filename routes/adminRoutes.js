import express from "express";
import QRCode from "qrcode";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { Student, Subject, Session, Attendance, Leave } from "../models/index.js";

const router = express.Router();

// Test route
router.get("/test", (req, res) => {
  console.log("Admin test route hit!");
  res.json({ message: "Admin routes working!" });
});

// Middleware to verify admin token
const verifyAdmin = (req, res, next) => {
  const token = req.cookies.adminToken;
  console.log("verifyAdmin - token:", token ? token.substring(0, 20) + "..." : "no token");
  console.log("verifyAdmin - cookies:", req.cookies);
  
  if (!token) {
    console.log("No token found, redirecting to login");
    return res.redirect("/admin/login");
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "admin_secret");
    console.log("Token verified successfully:", decoded);
    req.admin = decoded;
    next();
  } catch (err) {
    console.log("Token verification failed:", err.message);
    res.redirect("/admin/login");
  }
};

// Admin login page
router.get("/login", (req, res) => {
  res.render("admin/login");
});

// Admin login
router.post("/login", async (req, res) => {
  console.log("=== ADMIN LOGIN ROUTE HIT ===");
  console.log("Request body:", req.body);
  console.log("Request method:", req.method);
  console.log("Request url:", req.url);
  
  const { password } = req.body;
  
  console.log("Admin login attempt, password:", password);
  
  if (password === "admin@123") {
    const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "admin_secret", { expiresIn: "24h" });
    console.log("JWT token created:", token.substring(0, 20) + "...");
    res.cookie("adminToken", token, { 
      httpOnly: true, 
      secure: false, 
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000 // 24 hours
    });
    console.log("Cookie set, redirecting to dashboard");
    res.redirect("/admin/dashboard");
  } else {
    console.log("Invalid password");
    res.render("admin/login", { error: "Invalid password" });
  }
});

// Admin dashboard
router.get("/dashboard", verifyAdmin, async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  const sessions = await Session.find().sort({ createdAt: -1 }).limit(10);
  const subjects = await Subject.find().sort({ code: 1 });
  res.render("admin/dashboard", { students, sessions, subjects });
});

// Add student page
router.get("/students/add", verifyAdmin, (req, res) => {
  res.render("admin/add-student");
});

// Add student
router.post("/students/add", verifyAdmin, async (req, res) => {
  const { name, rollNo, department, registerNumber, address, phoneNumber } = req.body;
  
  try {
    console.log("Adding student:", { name, rollNo, department, registerNumber, address, phoneNumber });
    
    const student = new Student({
      name,
      rollNo,
      department,
      registerNumber,
      address,
      phoneNumber,
      password: registerNumber // Use student's registration number as password
    });
    
    await student.save();
    console.log("Student saved successfully:", student._id);
    res.redirect("/admin/dashboard");
  } catch (error) {
    console.error("Error adding student:", error);
    res.render("admin/add-student", { error: `Error adding student: ${error.message}` });
  }
});

// View all students
router.get("/students", verifyAdmin, async (req, res) => {
  const students = await Student.find().sort({ createdAt: -1 });
  
  // Calculate attendance percentage for each student
  const subjects = await Subject.find();
  const studentsWithStats = await Promise.all(
    students.map(async (student) => {
      const attendanceRecords = await Attendance.find({ student: student._id });
      const attendedPeriods = attendanceRecords.reduce((sum, att) => sum + (att.periods || 1), 0);
      
      // Calculate total periods from all sessions
      const allSessions = await Session.find();
      const totalPeriods = allSessions.reduce((sum, session) => sum + (session.periods || 1), 0);
      
      const overallPercentage = totalPeriods > 0 ? ((attendedPeriods / totalPeriods) * 100).toFixed(2) : 0;
      
      return {
        ...student.toObject(),
        attendedPeriods,
        totalPeriods,
        overallPercentage
      };
    })
  );
  
  res.render("admin/students", { students: studentsWithStats });
});

// View individual student details
router.get("/students/:id/details", verifyAdmin, async (req, res) => {
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).send("Student not found");
  
  const attendanceRecords = await Attendance.find({ student: req.params.id })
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
      const subjectSessions = await Session.find({ subjectCode: subject.code });
      const totalPeriods = subjectSessions.reduce((sum, session) => sum + (session.periods || 1), 0);
      
      const studentAttendance = await Attendance.find({ 
        student: req.params.id, 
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
  
  res.render("admin/student-details", { student, attendanceRecords: recordsWithSessions, attendanceStats });
});

// Delete student
router.delete("/students/:id", verifyAdmin, async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.json({ success: false, error: "Error deleting student" });
  }
});

// Create QR session
router.post("/session/create", verifyAdmin, async (req, res) => {
  const { title, subjectCode, periods, durationMinutes } = req.body;
  
  // Find subject
  const subject = await Subject.findOne({ code: subjectCode });
  if (!subject) {
    return res.status(400).send("Subject not found");
  }
  
  const sessionId = Math.random().toString(36).substring(2, 8);
  const token = Math.random().toString(36).substring(2, 8);
  const startTime = new Date();
  const minutes = Number(durationMinutes) > 0 ? Number(durationMinutes) : 10;
  const endTime = new Date(startTime.getTime() + minutes * 60 * 1000);

  const session = await Session.create({ 
    sessionId, 
    title: title || `${subject.name} Class`,
    subjectCode: subject.code,
    subjectName: subject.name,
    periods: Number(periods) || 1,
    token, 
    startTime, 
    endTime 
  });
  res.redirect(`/admin/session/${session.sessionId}`);
});

// Show session with QR code
router.get("/session/:sessionId", verifyAdmin, async (req, res) => {
  const session = await Session.findOne({ sessionId: req.params.sessionId });
  if (!session) return res.status(404).send("Session not found");

  const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
  const joinUrl = `${baseUrl}/student/scan?sessionId=${session.sessionId}&token=${session.token}`;
  const qrDataUrl = await QRCode.toDataURL(joinUrl);
  
  const attendees = await Attendance.find({ sessionId: session.sessionId })
    .populate('student', 'name rollNo department')
    .sort({ timestamp: -1 });
  
  // Get all students and find who is absent
  const allStudents = await Student.find().sort({ name: 1 });
  const attendedStudentIds = attendees.map(att => att.student._id.toString());
  const absentStudents = allStudents.filter(student => 
    !attendedStudentIds.includes(student._id.toString())
  );

  res.render("admin/session", { session, qrDataUrl, joinUrl, attendees, absentStudents });
});

// Delete session
router.delete("/session/:sessionId", verifyAdmin, async (req, res) => {
  try {
    const session = await Session.findOne({ sessionId: req.params.sessionId });
    if (!session) {
      return res.status(404).json({ success: false, error: "Session not found" });
    }
    
    // Delete all attendance records for this session
    await Attendance.deleteMany({ sessionId: req.params.sessionId });
    
    // Delete the session
    await Session.deleteOne({ sessionId: req.params.sessionId });
    
    res.json({ success: true, message: "Session deleted successfully" });
  } catch (error) {
    console.error("Error deleting session:", error);
    res.status(500).json({ success: false, error: "Error deleting session" });
  }
});

// View attendance records
router.get("/attendance", verifyAdmin, async (req, res) => {
  const { sessionId, date, subjectCode } = req.query;
  let query = {};
  
  if (sessionId) query.sessionId = sessionId;
  if (subjectCode) query.subjectCode = subjectCode;
  if (date) {
    const startDate = new Date(date);
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + 1);
    query.timestamp = { $gte: startDate, $lt: endDate };
  }
  
  const records = await Attendance.find(query)
    .populate('student', 'name rollNo department')
    .sort({ timestamp: -1 });
    
  const sessions = await Session.find().sort({ createdAt: -1 });
  const subjects = await Subject.find().sort({ code: 1 });
  
  res.render("admin/attendance", { 
    records, 
    sessions, 
    subjects,
    selectedSession: sessionId, 
    selectedDate: date,
    selectedSubject: subjectCode 
  });
});

// View specific session for attendance editing
router.get("/attendance/session/:sessionId", verifyAdmin, async (req, res) => {
  const session = await Session.findOne({ sessionId: req.params.sessionId });
  if (!session) return res.status(404).send("Session not found");
  
  const attendees = await Attendance.find({ sessionId: session.sessionId })
    .populate('student', 'name rollNo department')
    .sort({ timestamp: -1 });
  
  // Get all students and find who is absent
  const allStudents = await Student.find().sort({ name: 1 });
  const attendedStudentIds = attendees.map(att => att.student._id.toString());
  const absentStudents = allStudents.filter(student => 
    !attendedStudentIds.includes(student._id.toString())
  );
  
  res.render("admin/attendance-edit", { session, attendees, absentStudents });
});

// Logout
router.get("/logout", (req, res) => {
  res.clearCookie("adminToken");
  res.redirect("/admin/login");
});

// Leave Management Routes

// View all leave requests
router.get("/leaves", verifyAdmin, async (req, res) => {
  const { status } = req.query;
  let query = {};
  
  if (status) query.status = status;
  
  const leaves = await Leave.find(query)
    .populate('student', 'name rollNo department')
    .sort({ createdAt: -1 });
  
  // Calculate statistics
  const stats = {
    total: await Leave.countDocuments(),
    pending: await Leave.countDocuments({ status: 'Pending' }),
    approved: await Leave.countDocuments({ status: 'Approved' }),
    rejected: await Leave.countDocuments({ status: 'Rejected' })
  };
  
  res.render("admin/leaves", { leaves, stats, selectedStatus: status });
});

// Approve leave
router.post("/leaves/:id/approve", verifyAdmin, async (req, res) => {
  const { remarks } = req.body;
  
  try {
    await Leave.findByIdAndUpdate(req.params.id, {
      status: 'Approved',
      adminRemarks: remarks,
      approvedBy: 'Admin',
      approvedAt: new Date()
    });
    
    res.json({ success: true, message: "Leave approved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Error approving leave" });
  }
});

// Reject leave
router.post("/leaves/:id/reject", verifyAdmin, async (req, res) => {
  const { remarks } = req.body;
  
  try {
    await Leave.findByIdAndUpdate(req.params.id, {
      status: 'Rejected',
      adminRemarks: remarks,
      rejectedAt: new Date()
    });
    
    res.json({ success: true, message: "Leave rejected" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Error rejecting leave" });
  }
});

// Delete leave request
router.delete("/leaves/:id", verifyAdmin, async (req, res) => {
  try {
    await Leave.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: "Error deleting leave" });
  }
});

// Manual Attendance Management

// Mark absent student as present
router.post("/session/:sessionId/mark-present", verifyAdmin, async (req, res) => {
  const { studentId } = req.body;
  const { sessionId } = req.params;
  
  try {
    const session = await Session.findOne({ sessionId });
    if (!session) {
      return res.status(404).json({ success: false, error: "Session not found" });
    }
    
    const student = await Student.findById(studentId);
    if (!student) {
      return res.status(404).json({ success: false, error: "Student not found" });
    }
    
    // Check if already marked
    const existing = await Attendance.findOne({ sessionId, student: studentId });
    if (existing) {
      return res.json({ success: false, message: "Student already marked present" });
    }
    
    // Mark attendance
    await Attendance.create({
      sessionId,
      student: studentId,
      studentId: student.rollNo,
      studentName: student.name,
      subjectCode: session.subjectCode,
      subjectName: session.subjectName,
      periods: session.periods || 1,
      timestamp: new Date()
    });
    
    res.json({ success: true, message: "Student marked present successfully" });
  } catch (error) {
    console.error("Error marking attendance:", error);
    res.status(500).json({ success: false, error: "Error marking attendance" });
  }
});

// Remove attendance record (mark present as absent)
router.delete("/session/:sessionId/remove-attendance/:attendanceId", verifyAdmin, async (req, res) => {
  try {
    await Attendance.findByIdAndDelete(req.params.attendanceId);
    res.json({ success: true, message: "Attendance removed successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: "Error removing attendance" });
  }
});

export default router;
