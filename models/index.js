import mongoose from "mongoose";

// Student Schema
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  registerNumber: { type: String, required: true, unique: true },
  address: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  password: { type: String, required: true }
}, { timestamps: true });

// Subject Schema
const subjectSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ['Theory', 'Lab'], default: 'Theory' }
}, { timestamps: true });

// Session Schema
const sessionSchema = new mongoose.Schema({
  sessionId: { type: String, required: true, unique: true },
  title: { type: String, default: 'Class Session' },
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  periods: { type: Number, required: true, default: 1, min: 1 },
  token: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true }
}, { timestamps: true });

// Attendance Schema
const attendanceSchema = new mongoose.Schema({
  sessionId: { type: String, required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentId: { type: String, required: true },
  studentName: { type: String, required: true },
  subjectCode: { type: String, required: true },
  subjectName: { type: String, required: true },
  periods: { type: Number, required: true, default: 1 },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

// Add unique constraint to prevent duplicate attendance
attendanceSchema.index({ sessionId: 1, student: 1 }, { unique: true });

// Leave Application Schema
const leaveSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  studentId: { type: String, required: true },
  studentName: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  reason: { type: String, required: true },
  leaveType: { type: String, enum: ['Medical', 'Personal', 'Emergency', 'Other'], required: true },
  certificate: { type: String }, // File path or base64 for uploaded certificate
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  adminRemarks: { type: String },
  approvedBy: { type: String },
  approvedAt: { type: Date },
  rejectedAt: { type: Date }
}, { timestamps: true });

export const Student = mongoose.model("Student", studentSchema);
export const Subject = mongoose.model("Subject", subjectSchema);
export const Session = mongoose.model("Session", sessionSchema);
export const Attendance = mongoose.model("Attendance", attendanceSchema);
export const Leave = mongoose.model("Leave", leaveSchema);

