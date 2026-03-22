const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

/**
 * Send an email
 * @param {string} to - Recipient email
 * @param {string} subject - Subject line
 * @param {string} html - HTML body
 */
const sendEmail = async (to, subject, html) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
    console.log(`✉️  Email sent to ${to}`);
  } catch (err) {
    console.error('❌ Email send error:', err.message);
    // Don't throw — email failure shouldn't crash the API
  }
};

// --- Email Templates ---

const admissionConfirmationEmail = (parentName, studentName, classApplying) => `
<div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:8px;overflow:hidden">
  <div style="background:#1E3A8A;padding:24px;text-align:center">
    <h1 style="color:#fff;margin:0;font-size:22px">Excellent Public School</h1>
    <p style="color:#93C5FD;margin:4px 0 0">Admission Application Received</p>
  </div>
  <div style="padding:32px">
    <p>Dear <strong>${parentName}</strong>,</p>
    <p>Thank you for submitting an admission application for <strong>${studentName}</strong> (applying for Class <strong>${classApplying}</strong>).</p>
    <p>We have received your application and our admissions team will review it shortly. We will get back to you within <strong>3-5 working days</strong>.</p>
    <div style="background:#F3F4F6;border-radius:8px;padding:16px;margin:24px 0">
      <p style="margin:0;color:#374151;font-size:14px">For any queries, contact us at:<br/>
        📞 <strong>+91 98765 43210</strong><br/>
        ✉️ <strong>admissions@excellentschool.com</strong>
      </p>
    </div>
    <p>Warm regards,<br/><strong>Admissions Office</strong><br/>Excellent Public School</p>
  </div>
</div>`;

const contactAcknowledgmentEmail = (name) => `
<div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:8px;overflow:hidden">
  <div style="background:#1E3A8A;padding:24px;text-align:center">
    <h1 style="color:#fff;margin:0;font-size:22px">Excellent Public School</h1>
    <p style="color:#93C5FD;margin:4px 0 0">Message Received</p>
  </div>
  <div style="padding:32px">
    <p>Dear <strong>${name}</strong>,</p>
    <p>Thank you for reaching out to us! We have received your message and will get back to you within <strong>24-48 hours</strong>.</p>
    <p>Warm regards,<br/><strong>Excellent Public School</strong></p>
  </div>
</div>`;

const paymentReceiptEmail = (studentName, className, amount, paymentId) => `
<div style="font-family:sans-serif;max-width:600px;margin:auto;border:1px solid #eee;border-radius:8px;overflow:hidden">
  <div style="background:#1E3A8A;padding:24px;text-align:center">
    <h1 style="color:#fff;margin:0;font-size:22px">Excellent Public School</h1>
    <p style="color:#93C5FD;margin:4px 0 0">Fee Payment Receipt</p>
  </div>
  <div style="padding:32px">
    <p>Dear Parent/Guardian,</p>
    <p>This is to confirm that we have successfully received the fee payment for <strong>${studentName}</strong>.</p>
    <div style="background:#F0FDF4;border:1px solid #86EFAC;border-radius:8px;padding:16px;margin:24px 0">
      <table style="width:100%;font-size:14px;color:#374151">
        <tr><td><strong>Student Name</strong></td><td>${studentName}</td></tr>
        <tr><td><strong>Class</strong></td><td>${className}</td></tr>
        <tr><td><strong>Amount Paid</strong></td><td><strong>₹${(amount / 100).toFixed(2)}</strong></td></tr>
        <tr><td><strong>Payment ID</strong></td><td>${paymentId}</td></tr>
        <tr><td><strong>Status</strong></td><td style="color:#16A34A;font-weight:bold">✅ Successful</td></tr>
      </table>
    </div>
    <p>Please keep this email as your payment receipt.</p>
    <p>Warm regards,<br/><strong>Accounts Office</strong><br/>Excellent Public School</p>
  </div>
</div>`;

module.exports = {
  sendEmail,
  admissionConfirmationEmail,
  contactAcknowledgmentEmail,
  paymentReceiptEmail,
};
