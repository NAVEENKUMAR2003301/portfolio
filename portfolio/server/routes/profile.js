import { Router } from 'express';
import Profile from '../models/Profile.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();

// GET public profile
router.get('/', async (_req, res, next) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ error: 'Profile not set up' });
    res.json(profile);
  } catch (e) { next(e); }
});

// PUT (admin) – upsert single profile
router.put('/', requireAdmin, async (req, res, next) => {
  try {
    const profile = await Profile.findOneAndUpdate(
      {},
      req.body,
      { new: true, upsert: true, runValidators: true }
    );
    res.json(profile);
  } catch (e) { next(e); }
});

export default router;