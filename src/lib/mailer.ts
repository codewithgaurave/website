import nodemailer from 'nodemailer';

export const SMTP_CONFIG = {
  host: process.env.SMTP_HOST || 'smtp.hostinger.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : true,
  user: process.env.SMTP_USER || 'support@zomocook.com',
  pass: process.env.SMTP_PASS || 'Support147@#',
  adminEmail: process.env.ADMIN_EMAIL || 'support@zomocook.com',
};

export function createSmtpTransporter() {
  return nodemailer.createTransport({
    host: SMTP_CONFIG.host,
    port: SMTP_CONFIG.port,
    secure: SMTP_CONFIG.secure,
    auth: {
      user: SMTP_CONFIG.user,
      pass: SMTP_CONFIG.pass,
    },
  });
}

export async function sendAdminNotificationEmail({
  subject,
  html,
  replyTo,
}: {
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const transporter = createSmtpTransporter();
  return transporter.sendMail({
    from: `"Zomocook Notifications" <${SMTP_CONFIG.user}>`,
    to: SMTP_CONFIG.adminEmail,
    replyTo: replyTo || undefined,
    subject,
    html,
  });
}

export async function sendCustomerEmail({
  to,
  subject,
  html,
}: {
  to: string;
  subject: string;
  html: string;
}) {
  const transporter = createSmtpTransporter();
  return transporter.sendMail({
    from: `"ZomoCook Support" <${SMTP_CONFIG.user}>`,
    to,
    replyTo: SMTP_CONFIG.user,
    subject,
    html,
  });
}
