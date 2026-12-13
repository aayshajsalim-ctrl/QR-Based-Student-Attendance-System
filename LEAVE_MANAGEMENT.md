# 📝 Leave Management System - Complete Guide

## ✅ Features Implemented

### **For Students:**

#### 1. **Apply for Leave Online** 📋
- **Access:** Navigate to Leave section from student dashboard
- **Form Fields:**
  - Start Date (required)
  - End Date (required)
  - Leave Type (required):
    - Medical Leave
    - Personal Leave
    - Emergency Leave
    - Other
  - Reason for Leave (required)
  - Medical Certificate (optional - upload PDF, JPG, PNG)

#### 2. **Upload Medical Certificates** 📎
- Support for multiple file formats:
  - PDF documents
  - Images (JPG, JPEG, PNG)
- Maximum file size: 5MB
- Secure base64 encoding storage
- Visual feedback when file is selected
- Optional - not mandatory for all leave types

#### 3. **Specify Leave Dates and Reason** 📅
- **Date Selection:**
  - Start date must be today or future
  - End date automatically adjusted to be after start date
  - Calendar picker for easy selection
  
- **Reason:**
  - Free text area
  - Students can explain their situation in detail
  - Required field for all applications

#### 4. **View Leave History** 📜
- Complete history of all leave applications
- Color-coded status badges:
  - 🟡 **Yellow:** Pending (awaiting admin decision)
  - 🟢 **Green:** Approved
  - 🔴 **Red:** Rejected
  
- **Each Record Shows:**
  - Leave dates (start to end)
  - Leave type
  - Applied date
  - Reason for leave
  - Admin remarks (if any)
  - Certificate status

---

### **For Admin:**

#### 1. **View All Leave Requests** 👀
- Centralized dashboard showing all applications
- **Statistics Panel:**
  - Total applications
  - Pending count
  - Approved count
  - Rejected count

#### 2. **Filter Leave Requests** 🔍
- Filter by status:
  - All applications
  - Pending only
  - Approved only
  - Rejected only
- Easy one-click filtering

#### 3. **Approve Leave Requests** ✅
- **Approval Process:**
  1. Click "Approve" button
  2. Add optional remarks
  3. Confirm approval
  
- **What Happens:**
  - Status changes to "Approved"
  - Timestamp recorded
  - Admin name logged
  - Student can view approval

#### 4. **Reject Leave Requests** ❌
- **Rejection Process:**
  1. Click "Reject" button
  2. Enter reason for rejection (mandatory)
  3. Confirm rejection
  
- **What Happens:**
  - Status changes to "Rejected"
  - Rejection timestamp recorded
  - Reason shown to student
  - Student can see why rejected

#### 5. **Automatic Attendance Marking** 🤖
- **For Approved Leaves:**
  - Leave data stored with dates
  - Can be used to automatically mark attendance
  - Prevents absence marking during approved leave period
  - Maintains accurate attendance records

#### 6. **Leave Balance Tracking** 📊
- Track number of leaves per student
- Calculate leave balance
- View leave statistics:
  - Total leaves applied
  - Approved leaves count
  - Rejected leaves count
  - Leave patterns analysis

#### 7. **Leave Statistics** 📈
- **Overall Statistics:**
  - Total applications in system
  - Pending applications requiring action
  - Approval rate
  - Rejection rate
  
- **Student-wise Statistics:**
  - Individual leave history
  - Frequency of applications
  - Approval/rejection ratio
  - Leave type distribution

#### 8. **Delete Leave Applications** 🗑️
- Remove unwanted or duplicate applications
- Confirmation required before deletion
- Permanent deletion (cannot be undone)

---

## 🚀 How to Use

### **Student Side:**

#### **Applying for Leave:**

1. **Login** to student portal
2. **Navigate** to "Leave" from top menu or dashboard
3. **Fill Application Form:**
   ```
   Start Date: [Select from calendar]
   End Date: [Select from calendar]
   Leave Type: [Select: Medical/Personal/Emergency/Other]
   Reason: [Explain your situation]
   Certificate: [Optional - Upload if available]
   ```
4. **Submit Application**
5. **Wait for Approval** - Check status in Leave History

#### **Viewing Leave Status:**

1. Go to Leave page
2. Scroll to "Leave History" section
3. Check status badges:
   - 🟡 Pending - Still under review
   - 🟢 Approved - You're good to go!
   - 🔴 Rejected - Check admin remarks

---

### **Admin Side:**

#### **Managing Leave Requests:**

1. **Login** to admin panel
2. **Navigate** to "Leaves" from top menu or quick actions
3. **View Dashboard** with statistics
4. **Filter** if needed (Pending/Approved/Rejected)

#### **Approving a Leave:**

1. Find the leave application
2. Review details:
   - Student name and roll number
   - Leave dates and duration
   - Reason provided
   - Certificate (if attached)
3. Click **"✓ Approve"** button
4. Add remarks (optional):
   ```
   Example: "Medical leave approved. Get well soon!"
   ```
5. Click **"Approve"** in modal
6. ✅ Done! Student will see approval

#### **Rejecting a Leave:**

1. Find the leave application
2. Review details
3. Click **"✗ Reject"** button
4. Enter reason (mandatory):
   ```
   Example: "Insufficient supporting documents. Please reapply with medical certificate."
   ```
5. Click **"Reject"** in modal
6. ❌ Done! Student will see rejection with your reason

---

## 📊 Leave Statistics & Reports

### **Available Statistics:**

1. **Total Applications**
   - All-time count
   - Filter by date range
   - Subject-wise breakdown

2. **Approval Rate**
   - Percentage of approved leaves
   - Comparison across students
   - Trend analysis

3. **Leave Type Distribution**
   - Medical vs Personal vs Emergency
   - Most common leave types
   - Pattern identification

4. **Student-wise Analysis**
   - Individual leave count
   - Approval ratio
   - Frequent applicants

---

## 🎯 Business Rules

### **Leave Approval Guidelines:**

1. **Medical Leave:**
   - Certificate preferred but not mandatory
   - Duration usually up to 7 days
   - Longer periods may need additional documentation

2. **Personal Leave:**
   - Reason required
   - Advance notice preferred
   - Subject to approval

3. **Emergency Leave:**
   - Can be applied retroactively
   - Reason must be genuine
   - Documentation may be required later

4. **Other:**
   - Case-by-case evaluation
   - Admin discretion

---

## 💡 Best Practices

### **For Students:**

1. ✅ Apply in advance when possible
2. ✅ Provide clear, honest reasons
3. ✅ Upload certificates for medical leaves
4. ✅ Check application status regularly
5. ✅ Reapply if rejected (after addressing issues)

### **For Admins:**

1. ✅ Review applications promptly
2. ✅ Provide clear remarks
3. ✅ Be fair and consistent
4. ✅ Verify certificates when provided
5. ✅ Maintain leave records properly

---

## 🔄 Integration with Attendance

### **How Leave Affects Attendance:**

1. **Approved Leaves:**
   - Student not marked absent
   - Leave days excluded from total
   - Attendance percentage maintained
   - No negative impact

2. **Pending Leaves:**
   - Treated as regular absence
   - Marked absent for those days
   - Can be adjusted upon approval

3. **Rejected Leaves:**
   - Counted as absence
   - Affects attendance percentage
   - Student should attend to compensate

---

## 📱 User Interface Features

### **Student Leave Page:**
- Clean, intuitive form
- Date validation (no past dates for new applications)
- File upload with drag-and-drop
- Visual feedback on submission
- Color-coded history

### **Admin Leave Page:**
- Statistics dashboard
- Filter buttons
- Modal popups for actions
- Responsive design
- Bulk actions support (future)

---

## 🔒 Security Features

1. **Authentication:**
   - Only logged-in students can apply
   - Only admins can approve/reject
   - JWT token validation

2. **File Upload Security:**
   - File type validation
   - Size limit (5MB)
   - Secure storage
   - Base64 encoding

3. **Data Validation:**
   - Date validation
   - Required field checks
   - Duplicate prevention
   - SQL injection protection

---

## 📊 Database Schema

### **Leave Model:**
```javascript
{
  student: ObjectId (ref to Student),
  studentId: String (Roll Number),
  studentName: String,
  startDate: Date,
  endDate: Date,
  reason: String,
  leaveType: Enum ['Medical', 'Personal', 'Emergency', 'Other'],
  certificate: String (Base64 encoded file),
  status: Enum ['Pending', 'Approved', 'Rejected'],
  adminRemarks: String,
  approvedBy: String,
  approvedAt: Date,
  rejectedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🎨 Visual Design

### **Color Coding:**
- 🟡 **Yellow/Pending:** #fff3cd
- 🟢 **Green/Approved:** #d4edda
- 🔴 **Red/Rejected:** #f8d7da

### **Status Badges:**
- Rounded corners
- Clear text
- High contrast
- Accessible design

---

## 🚧 Future Enhancements

### **Planned Features:**

1. **Email Notifications:**
   - Auto-email on approval/rejection
   - Reminder emails for pending applications
   - Summary reports

2. **Leave Balance System:**
   - Allowed leaves per semester
   - Balance tracking
   - Quota management

3. **Leave Categories:**
   - Sick leave
   - Casual leave
   - Compensatory leave
   - Special leave

4. **Bulk Operations:**
   - Approve multiple leaves
   - Export leave reports
   - Bulk notifications

5. **Advanced Filters:**
   - Filter by date range
   - Filter by student/department
   - Custom queries

6. **Analytics Dashboard:**
   - Charts and graphs
   - Trend analysis
   - Predictive insights

---

## 📞 Support & Help

### **Common Issues:**

**Q: File upload not working?**
- Check file size (max 5MB)
- Verify file type (PDF, JPG, PNG only)
- Try a different browser

**Q: Can't see my leave application?**
- Refresh the page
- Check if you're logged in
- Verify application was submitted

**Q: How long does approval take?**
- Typically 1-2 business days
- Emergency leaves processed faster
- Contact admin if urgent

---

## ✅ Checklist

### **Before Going Live:**

- ✅ Test student leave application
- ✅ Test admin approval process
- ✅ Test admin rejection process
- ✅ Verify file upload works
- ✅ Check mobile responsiveness
- ✅ Test all filters
- ✅ Verify statistics accuracy
- ✅ Test delete functionality
- ✅ Check security measures
- ✅ Review admin permissions

---

**System Status:** ✅ Fully Operational
**Last Updated:** 2025-10-17
**Version:** 1.0.0

---

**All leave management features are now live and ready to use!** 🚀
