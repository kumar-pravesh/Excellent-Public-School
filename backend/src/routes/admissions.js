const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');
const { sendEmail, admissionConfirmationEmail } = require('../services/email');

// POST /api/admissions — public, submit form
router.post('/', async (req, res) => {
  const { student_name, dob, parent_name, class_applying, email, phone, prev_school } = req.body;

  if (!student_name || !dob || !parent_name || !class_applying || !email || !phone) {
    return res.status(400).json({ error: 'All required fields must be filled.' });
  }

  try {
    const { rows } = await pool.query(
      `INSERT INTO admissions (student_name, dob, parent_name, class_applying, email, phone, prev_school)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [student_name, dob, parent_name, class_applying, email, phone, prev_school]
    );

    // Send confirmation email
    await sendEmail(
      email,
      'Admission Application Received — Excellent Public School',
      admissionConfirmationEmail(parent_name, student_name, class_applying)
    );

    res.status(201).json({
      message: 'Application submitted successfully! A confirmation email has been sent.',
      data: rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/admissions — admin only
router.get('/', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM admissions ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /api/admissions/:id/status — admin only
router.patch('/:id/status', auth, async (req, res) => {
  const { status } = req.body;
  if (!['pending', 'accepted', 'rejected'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status value.' });
  }
  try {
    const { rows } = await pool.query(
      'UPDATE admissions SET status=$1 WHERE id=$2 RETURNING *',
      [status, req.params.id]
    );
    if (rows.length === 0) return res.status(404).json({ error: 'Submission not found.' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
