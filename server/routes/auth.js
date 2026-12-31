import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password required' });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ error: 'Server misconfigured: JWT_SECRET missing' });
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return token in the JSON body — frontend stores it
    res.json({ ok: true, token, email: admin.email });
  } catch (e) {
    next(e);
  }
});

// POST /api/auth/logout (frontend just deletes the token, but keep endpoint for symmetry)
router.post('/logout', (_req, res) => {
  res.json({ ok: true });
});

// GET /api/auth/me — reads token from Authorization header
router.get('/me', requireAuth, (req, res) => {
  res.json({ email: req.admin.email });
});

export default router;