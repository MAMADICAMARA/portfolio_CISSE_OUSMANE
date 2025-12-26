import express from 'express';
import Project from '../models/Project.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// GET all
router.get('/', async (req, res) => {
  const items = await Project.find().sort({ createdAt: -1 });
  res.json(items);
});

// GET by id
router.get('/:id', async (req, res) => {
  const item = await Project.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

// CREATE (admin)
router.post('/', requireAdmin, async (req, res) => {
  const doc = new Project(req.body);
  await doc.save();
  res.status(201).json(doc);
});

// UPDATE (admin)
router.put('/:id', requireAdmin, async (req, res) => {
  const doc = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});

// DELETE (admin)
router.delete('/:id', requireAdmin, async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
