import { Router } from 'express';
import Project from '../models/Project.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// GET all (public)
router.get('/', async (_req, res, next) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    res.json(projects);
  } catch (e) { next(e); }
});

// POST (admin)
router.post('/', requireAdmin, async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json(project);
  } catch (e) { next(e); }
});

// PUT (admin)
router.put('/:id', requireAdmin, async (req, res, next) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: 'Project not found' });
    res.json(updated);
  } catch (e) { next(e); }
});

// DELETE (admin)
router.delete('/:id', requireAdmin, async (req, res, next) => {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Project not found' });
    res.json({ ok: true });
  } catch (e) { next(e); }
});

export default router;