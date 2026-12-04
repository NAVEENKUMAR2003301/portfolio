import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import Admin from '../models/Admin.js';

dotenv.config();

const rl = readline.createInterface({ input, output });

try {
  const email = (await rl.question('Admin email: ')).trim().toLowerCase();
  const password = await rl.question('Admin password (min 8 chars): ');

  if (!email || password.length < 8) {
    console.error('❌ Email required and password must be 8+ chars');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log('⚠️  Admin already exists, updating password…');
    existing.passwordHash = await bcrypt.hash(password, 12);
    await existing.save();
  } else {
    const passwordHash = await bcrypt.hash(password, 12);
    await Admin.create({ email, passwordHash });
  }

  console.log('✅ Admin account ready');
  process.exit(0);
} catch (e) {
  console.error('❌', e.message);
  process.exit(1);
} finally {
  rl.close();
}