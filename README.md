# B.Tech QR Attendance Register System

A comprehensive attendance management system for B.Tech students with QR code-based check-in, subject-wise tracking, and period management.

## 📚 Subjects

The system includes the following subjects:

### Theory Subjects
- **AMT305** - Introduction to Machine Learning
- **CST303** - Computer Networks
- **ADT301** - Foundation of Data Science
- **AIT307** - Introduction to Artificial Intelligence
- **CST309** - Management of Software System
- **MCN301** - Disaster Management

### Lab Subjects
- **ADL331** - AI and Data Science Lab
- **CSL333** - Database Management System Lab

## 🚀 Features

### Admin Features
1. **Create Attendance Sessions**
   - Select subject from dropdown
   - Set number of periods (1-10)
   - Students get attendance count equal to periods
   - Set session duration

2. **QR Code Management**
   - Generate QR codes for sessions
   - Download QR codes for printing/sharing
   - Delete sessions when needed

3. **Attendance Tracking**
   - View all attendance records
   - Filter by subject, session, or date
   - See total periods conducted and attended
   - Subject-wise attendance reports

4. **Student Management**
   - Add/edit/delete students
   - View student details

### Student Features
1. **QR Code Scanning**
   - Scan QR codes with camera
   - Upload QR code images
   - Automatic attendance marking

2. **Attendance Dashboard**
   - View attendance percentage by subject
   - Color-coded progress bars:
     - 🟢 Green: 85% and above
     - 🟡 Yellow: 75-84%
     - 🔴 Red: Below 75%
   - Total periods attended vs total periods
   - Recent attendance history

3. **Profile Management**
   - View personal information
   - Update contact details

## 🎯 How Periods Work

- When creating a session, admin specifies the number of periods (e.g., 3 periods)
- Students who mark attendance for that session get 3 attendance counts
- Attendance percentage is calculated as: `(Attended Periods / Total Periods) × 100`

### Example:
```
Subject: Computer Networks (CST303)
- Session 1: 2 periods conducted
- Session 2: 3 periods conducted
- Total: 5 periods

Student attended Session 1 only:
- Attended: 2 periods
- Percentage: (2/5) × 100 = 40%
```

## 🔐 Login Credentials

### Admin
- URL: http://localhost:3000/admin/login
- Password: `admin@123`

### Student
- URL: http://localhost:3000/student/login
- Name/Roll No/Register Number + Password (Register Number)

## 📊 Attendance Reports

### Admin View
- Filter by subject to see all attendance for that subject
- Filter by session to see specific session attendance
- Filter by date to see daily attendance
- Total periods count shown in statistics

### Student View
- Subject-wise breakdown with percentages
- Visual progress bars
- Detailed period counts
- Recent attendance history

## 🛠️ Setup & Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Subjects** (Already done)
   ```bash
   node init-subjects.js
   ```

3. **Start Server**
   ```bash
   npm start
   ```

4. **Access Application**
   - Local: http://localhost:3000
   - Network: http://192.168.1.6:3000

## 📝 Usage Workflow

### For Admins:
1. Login to admin panel
2. Create a new session:
   - Select subject
   - Enter number of periods
   - Optionally add title
   - Set duration
3. Display QR code to students or download it
4. Monitor real-time attendance
5. View reports and statistics

### For Students:
1. Login to student portal
2. Scan QR code when teacher displays it
   - Use camera or upload image
3. Attendance marked automatically
4. View attendance percentage on dashboard
5. Track subject-wise progress

## 🔄 Database Models

### Subject
- Code (e.g., CST303)
- Name
- Type (Theory/Lab)

### Session
- Session ID
- Subject Code & Name
- Number of Periods
- Start/End Time
- Token (for validation)

### Attendance
- Student Reference
- Session ID
- Subject Code & Name
- Periods (count from session)
- Timestamp

## 🎨 Color Coding

**Attendance Percentages:**
- **Green (Good)**: ≥85% - Student is doing well
- **Yellow (Warning)**: 75-84% - Borderline, needs improvement
- **Red (Danger)**: <75% - Critical, immediate attention needed

## 💡 Tips

1. **For Best Results**: Maintain at least 75% attendance in all subjects
2. **QR Upload**: Use clear, well-lit QR code images for best detection
3. **Period Planning**: Set accurate period counts for fair attendance calculation
4. **Regular Monitoring**: Check attendance dashboard weekly

## 🐛 Troubleshooting

- **Server not starting**: Run `npm install` and check MongoDB is running
- **QR not detected**: Ensure good lighting and clear QR code image
- **Attendance not showing**: Refresh page and check session is active

---

**Developed for B.Tech Attendance Management**
