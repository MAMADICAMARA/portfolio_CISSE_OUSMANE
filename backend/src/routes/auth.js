import express from 'express';
import Admin from '../models/Admin.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const admin = await Admin.findOne({ email });
  if (!admin) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, admin.passwordHash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.json({ token });
});

// register - only allowed if no admin exists
router.post('/register', async (req, res) => {
  const existing = await Admin.countDocuments();
  if (existing > 0) return res.status(403).json({ error: 'Admin already exists' });
  const { email, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);
  const admin = new Admin({ email, name, passwordHash: hash });
  await admin.save();
  const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '7d' });
  res.status(201).json({ token });
});

export default router;
