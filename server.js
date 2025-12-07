const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { readDB, writeDB } = require('./db');

const app = express();
const PORT = 3000;
const SECRET = 'broto-type-secret-key-2025';

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Auth middleware
function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
}

// Sign Up
app.post('/api/signup', (req, res) => {
  const { email, password, name } = req.body;
  if (!email || !password || !name) return res.status(400).json({ error: 'Missing fields' });

  const db = readDB();
  if (db.users.find(u => u.email === email)) return res.status(400).json({ error: 'User exists' });

  const hashedPwd = bcrypt.hashSync(password, 10);
  const user = { id: Date.now(), email, password: hashedPwd, name };
  db.users.push(user);
  writeDB(db);

  const token = jwt.sign({ id: user.id, email }, SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, email, name } });
});

// Log In
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

  const db = readDB();
  const user = db.users.find(u => u.email === email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign({ id: user.id, email }, SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, email, name: user.name } });
});

// Get all courses
app.get('/api/courses', (req, res) => {
  const db = readDB();
  res.json(db.courses);
});

// Enroll in course
app.post('/api/enroll', verifyToken, (req, res) => {
  const { courseId } = req.body;
  const db = readDB();
  const course = db.courses.find(c => c.id === courseId);
  if (!course) return res.status(404).json({ error: 'Course not found' });

  const existing = db.enrollments.find(e => e.userId === req.user.id && e.courseId === courseId);
  if (existing) return res.status(400).json({ error: 'Already enrolled' });

  const enrollment = { id: Date.now(), userId: req.user.id, courseId, enrolledAt: new Date() };
  db.enrollments.push(enrollment);
  writeDB(db);

  res.json({ message: 'Enrolled successfully', enrollment });
});

// Get user's enrollments
app.get('/api/my-courses', verifyToken, (req, res) => {
  const db = readDB();
  const enrollments = db.enrollments.filter(e => e.userId === req.user.id);
  const courses = enrollments.map(e => {
    const course = db.courses.find(c => c.id === e.courseId);
    return { ...course, enrolledAt: e.enrolledAt };
  });
  res.json(courses);
});

// Log out (client-side, but endpoint for completeness)
app.post('/api/logout', verifyToken, (req, res) => {
  res.json({ message: 'Logged out' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Serve frontend on http://localhost:5000 (from another terminal with: npx serve . -l 5000)');
});
