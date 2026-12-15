const express = require('express');
const mongoose = require('mongoose');
const app = express();

app.use(express.json());
app.use('/courses', require('./routes/courses'));
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.status === 400)
    return res.status(400).json({ error: 'Invalid or incomplete request' });
  console.error(err.message);
  res.status(500).json({ error: 'Server error' });
});

if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/course_management')
    .then(() => app.listen(process.env.PORT || 3000, () => console.log('Course API ready')))
    .catch(err => { console.error(err.message); process.exitCode = 1; });
}
module.exports = app;
