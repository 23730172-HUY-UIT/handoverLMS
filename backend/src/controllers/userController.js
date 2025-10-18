import { userService } from '../services/index.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const getAllUsers = async (req, res) => {
  try {
    const currentUser = req.user;
    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Admin only' });
    }
    const rows = await userService.getAllUsers();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const updateUserByAdmin = async (req, res) => {
  try {
    const currentUser = req.user;
    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Admin only' });
    }
  const { id: user_id } = req.params;
    const { role, level, title } = req.body;
    if (!id) return res.status(400).json({ error: 'Missing user id' });
  const updated = await userService.updateUserById(user_id, { role, level, title });
    if (!updated) return res.status(404).json({ error: 'User not found or no fields to update' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const registerUser = async (req, res) => {
  try {
    const { username, password, role, name, email } = req.body;
    if (!username || !password || !name || !email) return res.status(400).json({ error: 'Missing required fields' });
    const exists = await userService.findUserByUsernameOrEmail(username, email);
    if (exists) return res.status(409).json({ error: 'Username or email already exists' });
    const hash = await bcrypt.hash(password, 10);
    const created = await userService.createUser({ username, passwordHash: hash, role, name, email });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Missing username or password' });
    const user = await userService.findUserByUsername(username);
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });
    const token = jwt.sign(
      { id: user.id, username: user.username.trim(), role: user.role.trim() },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );
    res.json({ token, id: user.user_id, username: user.username.trim(), role: user.role.trim(), name: user.name ? user.name.trim() : undefined, email: user.email ? user.email.trim() : undefined });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const getUsersByRole = async (req, res) => {
  try {
    const currentUser = req.user;
    if (!currentUser || currentUser.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden: Admin only' });
    }
    const { role } = req.query;
    if (!role || !['learner', 'teacher'].includes(role)) {
      return res.status(400).json({ error: 'Role must be learner or teacher' });
    }
    const rows = await userService.getUsersByRole(role);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};
