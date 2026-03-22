const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// GET /api/notices — public
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM notices ORDER BY is_pinned DESC, created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/notices — admin only
router.post('/', auth, async (req, res) => {
  const { title, content, category = 'general', is_pinned = false } = req.body;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required.' });
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO notices (title, content, category, is_pinned) VALUES ($1,$2,$3,$4) RETURNING *',
      [title, content, category, is_pinned]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/notices/:id — admin only
router.put('/:id', auth, async (req, res) => {
  const { title, content, category, is_pinned } = req.body;
  try {
    const { rows } = await pool.query(
      `UPDATE notices SET title=$1, content=$2, category=$3, is_pinned=$4, updated_at=NOW()
       WHERE id=$5 RETURNING *`,
      [title, content, category, is_pinned, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Notice not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/notices/:id — admin only
router.delete('/:id', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'DELETE FROM notices WHERE id=$1 RETURNING *', [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Notice not found.' });
    res.json({ message: 'Notice deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
