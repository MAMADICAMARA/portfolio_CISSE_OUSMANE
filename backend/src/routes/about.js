import express from 'express';
import About from '../models/About.js';
import { requireAdmin } from '../middleware/auth.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const doc = await About.findOne();
  res.json(doc || {});
});

router.put('/', requireAdmin, async (req, res) => {
  const updates = req.body;
  let doc = await About.findOne();
  if (!doc) {
    doc = new About(updates);
  } else {
    Object.assign(doc, updates);
  }
  await doc.save();
  res.json(doc);
});

export default router;
