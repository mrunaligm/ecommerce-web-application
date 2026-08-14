import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const router = express.Router();

const token = id => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'All fields are required' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email already registered' });

    const user = await User.create({
      name, email, password: await bcrypt.hash(password, 10)
    });
    res.status(201).json({ token: token(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user || !(await bcrypt.compare(req.body.password, user.password)))
      return res.status(401).json({ message: 'Invalid email or password' });

    res.json({ token: token(user._id), user: { id: user._id, name: user.name, email: user.email, isAdmin: user.isAdmin } });
  } catch (e) { res.status(500).json({ message: e.message }); }
});

export default router;
