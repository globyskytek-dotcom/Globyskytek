import express, { Request, Response } from 'express';
import nodemailer from 'nodemailer';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const COMPANY_EMAIL = 'support@globyskyteksolution.com';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

app.post('/api/contact', async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, service, message } = req.body;
    if (!fullName || !email || !service || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    await transporter.sendMail({
      from: `"Globyskytek Website" <${process.env.GMAIL_USER}>`,
      to: COMPANY_EMAIL,
      replyTo: email,
      subject: 'New Website Inquiry - Globyskytek Solutions',
      text: `New Inquiry\nName: ${fullName}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nService: ${service}\nMessage: ${message}`,
      html: `<p><b>Name:</b> ${escapeHtml(fullName)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Phone:</b> ${phone ? escapeHtml(phone) : 'Not provided'}</p><p><b>Service:</b> ${escapeHtml(service)}</p><p><b>Message:</b> ${escapeHtml(message)}</p>`,
    });
    await transporter.sendMail({
      from: `"Globyskytek Solutions" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: "We've received your message - Globyskytek Solutions",
      text: `Hi ${fullName},\n\nThank you for contacting Globyskytek Solutions. We will get back to you within 24 hours.\n\nBest regards,\nGlobyskytek Solutions Team\nRaleigh, NC\n+1 (877) 390-0052`,
      html: `<p>Hi ${escapeHtml(fullName)},</p><p>Thank you for contacting <b>Globyskytek Solutions</b>. We will get back to you within 24 hours.</p><p>Best regards,<br><b>Globyskytek Solutions Team</b><br>Raleigh, NC<br>+1 (877) 390-0052</p>`,
    });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Contact API error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.post('/api/chat-message', async (req: Request, res: Response) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    await transporter.sendMail({
      from: `"Globyskytek Chat" <${process.env.GMAIL_USER}>`,
      to: COMPANY_EMAIL,
      replyTo: email,
      subject: 'New Chat Message - Globyskytek Solutions',
      text: `Chat Message\nName: ${name}\nEmail: ${email}\nMessage: ${message}`,
      html: `<p><b>Name:</b> ${escapeHtml(name)}</p><p><b>Email:</b> ${escapeHtml(email)}</p><p><b>Message:</b> ${escapeHtml(message)}</p>`,
    });
    res.status(200).json({ success: true });
  } catch (err) {
    console.error('Chat API error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});