const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const validator = require('validator');

let MessageModel;
try {
  MessageModel = require('../models/Message');
} catch (err) {
  MessageModel = null;
}

/**
 * POST /api/contact
 * Body: { name, email, message }
 * Sends email and optionally saves message to MongoDB if MONGO_URI is configured.
 */
router.post('/', async (req, res) => {
  const { name = '', email = '', message = '' } = req.body || {};

  // Basic validation and sanitization
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'name, email and message are required' });
  }
  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: 'invalid email' });
  }
  if (name.length > 200 || message.length > 5000) {
    return res.status(400).json({ error: 'input too long' });
  }

  // Create transporter from env
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for others
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  const receiver = process.env.CONTACT_RECEIVER || process.env.EMAIL_USER;
  const siteName = process.env.SITE_NAME || 'Portfolio';

  const mailOptions = {
    from: `"${name}" <${email}>`,
    to: receiver,
    subject: `[${siteName}] Contact from ${name}`,
    text: `You received a new message via ${siteName} contact form.\n\nFrom: ${name} <${email}>\n\nMessage:\n${message}`,
    html: `<p>You received a new message via <strong>${siteName}</strong> contact form.</p>
           <p><strong>From:</strong> ${name} &lt;${email}&gt;</p>
           <p><strong>Message:</strong></p>
           <p>${validator.escape(message).replace(/\n/g, '<br/>')}</p>`
  };

  try {
    // send the email
    await transporter.sendMail(mailOptions);

    // try to save to DB if model exists
    if (MessageModel) {
      try {
        const m = new MessageModel({ name: validator.escape(name), email: validator.normalizeEmail(email), message });
        await m.save();
      } catch (saveErr) {
        console.warn('Message save failed:', saveErr);
        // do not fail the request if save fails
      }
    }

    return res.json({ ok: true, message: 'Message sent' });
  } catch (err) {
    console.error('Contact send error:', err);
    return res.status(500).json({ error: 'Failed to send message' });
  }
});

module.exports = router;
