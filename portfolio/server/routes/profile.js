import { Router } from 'express';
import Profile from '../models/Profile.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.get('/', async (_req, res, next) => {
  try {
    const profile = await Profile.findOne();
    if (!profile) return res.status(404).json({ error: 'Profile not set up' });
    res.json(profile);
  } catch (e) { next(e); }
});

router.put('/', requireAuth, async (req, res, next) => {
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