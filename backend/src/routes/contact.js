const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');
const { sendEmail, contactAcknowledgmentEmail } = require('../services/email');

// POST /api/contact — public
router.post('/', async (req, res) => {
  const { name, email, phone, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO contact_messages (name, email, phone, subject, message)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [name, email, phone, subject, message]
    );

    await sendEmail(
      email,
      'Message Received — Excellent Public School',
      contactAcknowledgmentEmail(name)
    );

    res.status(201).json({
      message: 'Your message has been sent! We will get back to you shortly.',
      data: rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/contact — admin only
router.get('/', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM contact_messages ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/contact/:id/read — admin only
router.patch('/:id/read', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'UPDATE contact_messages SET is_read=true WHERE id=$1 RETURNING *',
      [req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Message not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
