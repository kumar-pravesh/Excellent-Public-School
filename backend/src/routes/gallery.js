const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// GET /api/gallery — public
router.get('/', async (req, res) => {
  try {
    const { category } = req.query;
    let query = 'SELECT * FROM gallery ORDER BY created_at DESC';
    let params = [];
    if (category && category !== 'all') {
      query = 'SELECT * FROM gallery WHERE category=$1 ORDER BY created_at DESC';
      params = [category];
    }
    const { rows } = await pool.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/gallery — admin only
router.post('/', auth, async (req, res) => {
  const { title, image_url, category = 'events' } = req.body;
  if (!title || !image_url) {
    return res.status(400).json({ error: 'Title and image_url are required.' });
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO gallery (title, image_url, category) VALUES ($1,$2,$3) RETURNING *',
      [title, image_url, category]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/gallery/:id — admin only
router.put('/:id', auth, async (req, res) => {
  const { title, image_url, category } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE gallery SET title=$1, image_url=$2, category=$3 WHERE id=$4 RETURNING *',
      [title, image_url, category, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Image not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/gallery/:id — admin only
router.delete('/:id', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'DELETE FROM gallery WHERE id=$1 RETURNING *', [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Image not found.' });
    res.json({ message: 'Image deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
