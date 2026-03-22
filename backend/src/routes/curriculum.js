const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

// GET /api/curriculum — public
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM curriculum ORDER BY sort_order ASC, id ASC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/curriculum — admin only
router.post('/', auth, async (req, res) => {
  const { level, class_range, subject, description, sort_order = 0 } = req.body;
  if (!level || !class_range || !subject) {
    return res.status(400).json({ error: 'Level, class_range, and subject are required.' });
  }
  try {
    const { rows } = await pool.query(
      'INSERT INTO curriculum (level, class_range, subject, description, sort_order) VALUES ($1,$2,$3,$4,$5) RETURNING *',
      [level, class_range, subject, description, sort_order]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /api/curriculum/:id — admin only
router.put('/:id', auth, async (req, res) => {
  const { level, class_range, subject, description, sort_order } = req.body;
  try {
    const { rows } = await pool.query(
      'UPDATE curriculum SET level=$1, class_range=$2, subject=$3, description=$4, sort_order=$5 WHERE id=$6 RETURNING *',
      [level, class_range, subject, description, sort_order, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Curriculum entry not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /api/curriculum/:id — admin only
router.delete('/:id', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'DELETE FROM curriculum WHERE id=$1 RETURNING *', [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Entry not found.' });
    res.json({ message: 'Curriculum entry deleted.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
