import { packageService } from '../services/index.js';

export const getPackages = async (req, res) => {
  try {
    const rows = await packageService.getAllPackages();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const createPackage = async (req, res) => {
  try {
    const { title, description, course_ids } = req.body;
    if (!title || !course_ids || !Array.isArray(course_ids)) return res.status(400).json({ error: 'Missing required fields' });
    const created = await packageService.createPackage({ title, description, course_ids });
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const updatePackage = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, course_ids } = req.body;
    const updated = await packageService.updatePackageById(id, { title, description, course_ids });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};

export const deletePackage = async (req, res) => {
  try {
    const { id } = req.params;
    await packageService.deletePackageById(id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: 'Database error', details: err.message });
  }
};
