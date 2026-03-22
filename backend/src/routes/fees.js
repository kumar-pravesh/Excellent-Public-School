const express = require('express');
const router = express.Router();
const Razorpay = require('razorpay');
const crypto = require('crypto');
const pool = require('../db');
const auth = require('../middleware/auth');
const { sendEmail, paymentReceiptEmail } = require('../services/email');

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// POST /api/fees/create-order — public
router.post('/create-order', async (req, res) => {
  const { student_name, class: className, email, phone, amount } = req.body;

  if (!student_name || !className || !email || !phone || !amount) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const amountInPaise = parseInt(amount) * 100; // Convert ₹ to paise

  try {
    const order = await razorpay.orders.create({
      amount: amountInPaise,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`,
    });

    // Save to DB
    const { rows } = await pool.query(
      `INSERT INTO fee_payments (student_name, class, email, phone, amount, razorpay_order_id)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [student_name, className, email, phone, amountInPaise, order.id]
    );

    res.status(201).json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
      dbRecord: rows[0],
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/fees/verify — public, called after successful payment
router.post('/verify', async (req, res) => {
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  } = req.body;

  // Verify signature
  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');

  if (expectedSignature !== razorpay_signature) {
    return res.status(400).json({ error: 'Payment verification failed. Invalid signature.' });
  }

  try {
    // Update payment record
    const { rows } = await pool.query(
      `UPDATE fee_payments
       SET razorpay_payment_id=$1, status='paid'
       WHERE razorpay_order_id=$2 RETURNING *`,
      [razorpay_payment_id, razorpay_order_id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Payment record not found.' });
    }

    const payment = rows[0];

    // Send receipt email
    await sendEmail(
      payment.email,
      'Fee Payment Receipt — Excellent Public School',
      paymentReceiptEmail(payment.student_name, payment.class, payment.amount, razorpay_payment_id)
    );

    res.json({
      message: 'Payment verified successfully! A receipt has been sent to your email.',
      payment,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/fees — admin only
router.get('/', auth, async (req, res) => {
  try {
    const { rows } = await pool.query(
      'SELECT * FROM fee_payments ORDER BY created_at DESC'
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
