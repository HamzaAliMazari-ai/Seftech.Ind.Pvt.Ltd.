const nodemailer = require('nodemailer');
const env = require('./env');

let cachedTransporter = null;

function isSmtpConfigured() {
  return Boolean(env.smtpHost && env.smtpUser && env.smtpPass);
}

function getTransporter() {
  if (!isSmtpConfigured()) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }
  return cachedTransporter;
}

async function sendEnquiryNotification(enquiry) {
  const transporter = getTransporter();
  if (!transporter) {
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  const subjectLine = `[SEFTECH Website Enquiry] ${enquiry.sector} — ${enquiry.name}`;
  const textBody = [
    'New Project Enquiry Received via SEFTECH Website',
    '--------------------------------------------------',
    `Name: ${enquiry.name}`,
    `Organization / Ministry: ${enquiry.company || 'N/A'}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Sector: ${enquiry.sector}`,
    `Subject: ${enquiry.subject || 'N/A'}`,
    '',
    'Message / Project Scope:',
    enquiry.message,
    '',
    `Enquiry ID: #${enquiry.id}`,
    `Submitted At: ${new Date(enquiry.createdAt).toISOString()}`,
  ].join('\n');

  await transporter.sendMail({
    from: `"SEFTECH Website" <${env.smtpFrom || env.smtpUser}>`,
    to: env.enquiryNotifyTo,
    replyTo: enquiry.email,
    subject: subjectLine,
    text: textBody,
  });

  return { sent: true };
}

module.exports = { sendEnquiryNotification, isSmtpConfigured };
