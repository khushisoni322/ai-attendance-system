const mongoose = require('mongoose');

const AttendanceSchema = new mongoose.Schema({
  studentName: String,
  studentId: String,
  status: { type: String, default: 'Present' },
  gestureUsed: String, 
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Attendance', AttendanceSchema);