const mongoose = require('mongoose');

const requiredText = { type: String, trim: true, required: true };
const courseSchema = new mongoose.Schema({
  title: requiredText,
  description: requiredText,
  instructorName: requiredText,
  price: { type: Number, required: true, min: 0 },
  category: requiredText,
  enrolledStudents: {
    type: Number, default: 0, required: true, min: 0,
    validate: Number.isSafeInteger
  }
}, { collection: 'courses', versionKey: false });

module.exports = mongoose.model('Courses', courseSchema);
