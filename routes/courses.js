const router = require('express').Router();
const Course = require('../models/Course');

function validate(req, res, next) {
  const body = req.body;
  const fields = ['title', 'description', 'instructorName', 'category'];
  if (!body || Array.isArray(body) || typeof body !== 'object' ||
      !Object.keys(body).length || Object.keys(body).some(key => {
        if (fields.includes(key)) return typeof body[key] !== 'string' || !body[key].trim();
        if (key === 'price') return !Number.isFinite(body.price) || body.price < 0;
        if (key === 'enrolledStudents') return !Number.isSafeInteger(body[key]) || body[key] < 0;
        return true;
      })) return res.status(400).json({ error: 'Invalid course fields' });
  next();
}

router.param('id', (req, res, next, id) => {
  if (!/^[a-f0-9]{24}$/i.test(id)) return res.status(400).json({ error: 'Invalid course ID' });
  next();
});

router.post('/', validate, async (req, res) => {
  const course = await Course.create(req.body);
  res.status(201).json(course);
});

router.get('/', async (req, res) => {
  res.json(await Course.find().sort({ title: 1 }));
});

function sendCourse(res, course) {
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.json(course);
}

router.get('/:id', async (req, res) => {
  sendCourse(res, await Course.findById(req.params.id));
});

router.put('/:id', validate, async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id,
    { $set: req.body }, { new: true, runValidators: true });
  sendCourse(res, course);
});

router.delete('/:id', async (req, res) => {
  const course = await Course.findByIdAndDelete(req.params.id);
  if (!course) return res.status(404).json({ error: 'Course not found' });
  res.status(204).end();
});

module.exports = router;
