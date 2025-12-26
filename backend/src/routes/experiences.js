import express from 'express';
import Experience from '../models/Experience.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const items = await Experience.find().sort({ startDate: -1 });
  res.json(items);
});

router.get('/:id', async (req, res) => {
  const item = await Experience.findById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

router.post('/', requireAdmin, async (req, res) => {
  const doc = new Experience(req.body);
  await doc.save();
  res.status(201).json(doc);
});

router.put('/:id', requireAdmin, async (req, res) => {
  const doc = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});

router.delete('/:id', requireAdmin, async (req, res) => {
  await Experience.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
