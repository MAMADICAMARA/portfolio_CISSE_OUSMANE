import express from 'express';
import ContactMessage from '../models/ContactMessage.js';
import nodemailer from 'nodemailer';

const router = express.Router();

router.post('/', async (req, res) => {
  const { name, email, subject, message } = req.body;
  const doc = new ContactMessage({ name, email, subject, message });
  await doc.save();

  // try to send email if SMTP configured - do NOT await (send in background)
  if (process.env.SMTP_HOST && process.env.SMTP_USER) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      // send but don't await — log errors asynchronously
      transporter.sendMail({
        from: `Website <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_RECEIVER || process.env.SMTP_USER,
        subject: `Website contact: ${subject || 'Message'}`,
        replyTo: email,
        text: `${message}\n\nFrom: ${name} <${email}>`,
      }).catch((err) => console.error('Email send failed', err));
    } catch (err) {
      console.error('Email setup failed', err);
    }
  }

  res.json({ ok: true });
});

export default router;
