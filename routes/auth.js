import express from 'express';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import { StreamChat } from 'stream-chat';

const router = express.Router();

const api_key = process.env.STREAM_API_KEY;
const api_secret = process.env.STREAM_API_SECRET;

// In-memory storage (for demo; replace with DB for production)
const users = [];
const sessions = {};

// Signup
router.post('/signup', async (req, res) => {
  try {
    const { fullname, username, password, phonenumber } = req.body;

    if (users.find(u => u.username === username)) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    const userId = crypto.randomBytes(16).toString('hex');
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = { userId, fullname, username, hashedPassword, phonenumber };
    users.push(user);

    const client = StreamChat.getInstance(api_key, api_secret);
    const token = client.createToken(userId);

    sessions[userId] = token;

    res.status(200).json({ token, fullname, username, userId, phonenumber });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);
    if (!user) return res.status(400).json({ message: 'User not found' });

    const valid = await bcrypt.compare(password, user.hashedPassword);
    if (!valid) return res.status(400).json({ message: 'Incorrect password' });

    const client = StreamChat.getInstance(api_key, api_secret);
    const token = client.createToken(user.userId);

    sessions[user.userId] = token;

    res.status(200).json({
      token,
      fullname: user.fullname,
      username: user.username,
      userId: user.userId
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;
