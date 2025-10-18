import { newsService } from '../services/index.js';

// Middleware kiểm tra quyền admin (giả lập, thực tế nên xác thực JWT/session)
const isAdmin = (req, res, next) => {
  // Giả lập: truyền role qua header (x-real-role: admin)
  const role = req.headers['x-real-role'] || req.user?.role;
  if (role === 'admin') return next();
  return res.status(403).json({ error: 'Forbidden: admin only' });
};

export const getAllNews = async (req, res) => {
  try {
    const rows = await newsService.getAllNews();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const updateNews = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await newsService.updateNewsById(id, req.body);
    if (!updated) return res.status(404).json({ error: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const deleteNews = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await newsService.deleteNewsById(id);
    if (!deleted) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export { isAdmin };

export const getNewsById = async (req, res) => {
  try {
    const { id } = req.params;
    const row = await newsService.getNewsById(id);
    if (!row) return res.status(404).json({ error: 'Not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const createNews = async (req, res) => {
  try {
    const created = await newsService.createNews(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};
