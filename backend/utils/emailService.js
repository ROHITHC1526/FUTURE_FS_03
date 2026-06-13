const nodemailer = require('nodemailer');

/**
 * TITAN FITNESS — Email Service
 * Sends transactional emails via Gmail SMTP
 */

// Create reusable transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT),
    secure: false, // true for 465, false for 587
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

/**
 * Send an email
 */
const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const transporter = createTransporter();

    const mailOptions = {
      from: `"${process.env.FROM_NAME}" <${process.env.FROM_EMAIL}>`,
      to,
      subject,
      html,
      text: text || subject,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log(`📧 Email sent to ${to}: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error(`❌ Email failed to ${to}:`, error.message);
    return { success: false, error: error.message };
  }
};

// ─── Email Templates ─────────────────────────────

const emailHeader = `
  <div style="background:#000;padding:30px 20px;text-align:center;border-bottom:2px solid #C0C0C0;">
    <h1 style="color:#C0C0C0;font-family:'Helvetica Neue',Arial,sans-serif;font-size:28px;letter-spacing:8px;margin:0;">
      TITAN FITNESS
    </h1>
    <p style="color:#666;font-size:11px;letter-spacing:4px;margin:5px 0 0;">TRANSFORM YOUR BODY</p>
  </div>
`;

const emailFooter = `
  <div style="background:#0a0a0a;padding:25px 20px;text-align:center;border-top:1px solid #2a2a2a;">
    <p style="color:#666;font-size:12px;margin:0 0 8px;">
      TITAN FITNESS — 123 Fitness Avenue, MG Road, Bangalore 560001
    </p>
    <p style="color:#666;font-size:11px;margin:0;">
      📞 +91 98765 43210 &nbsp;|&nbsp; 📧 info@titanfitness.com
    </p>
    <p style="color:#444;font-size:10px;margin:10px 0 0;">
      © ${new Date().getFullYear()} TITAN FITNESS. All rights reserved.
    </p>
  </div>
`;

const wrapEmail = (body) => `
<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#111;font-family:'Helvetica Neue',Arial,sans-serif;">
  <div style="max-width:600px;margin:0 auto;background:#111;">
    ${emailHeader}
    <div style="padding:30px 25px;">
      ${body}
    </div>
    ${emailFooter}
  </div>
</body>
</html>
`;

/**
 * Welcome email — sent after registration
 */
exports.sendWelcomeEmail = async (user) => {
  const html = wrapEmail(`
    <h2 style="color:#fff;font-size:22px;margin:0 0 15px;">Welcome to TITAN FITNESS, ${user.name}! 💪</h2>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Your account has been created successfully. You're now part of an elite community dedicated to transformation and excellence.
    </p>

    <div style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:20px;margin:20px 0;">
      <p style="color:#C0C0C0;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 12px;">Your Account Details</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="color:#666;font-size:13px;padding:6px 0;">Name</td>
          <td style="color:#fff;font-size:13px;padding:6px 0;text-align:right;">${user.name}</td>
        </tr>
        <tr>
          <td style="color:#666;font-size:13px;padding:6px 0;">Email</td>
          <td style="color:#fff;font-size:13px;padding:6px 0;text-align:right;">${user.email}</td>
        </tr>
        <tr>
          <td style="color:#666;font-size:13px;padding:6px 0;">Referral Code</td>
          <td style="color:#C9A84C;font-size:13px;padding:6px 0;text-align:right;font-weight:bold;">${user.referralCode || 'N/A'}</td>
        </tr>
      </table>
    </div>

    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Share your referral code with friends and earn <strong style="color:#C9A84C;">₹500 credit</strong> for every friend who joins!
    </p>

    <div style="text-align:center;margin:25px 0;">
      <a href="${process.env.FRONTEND_URL}" style="display:inline-block;background:linear-gradient(135deg,#C0C0C0,#E8E8E8);color:#000;text-decoration:none;padding:14px 35px;border-radius:4px;font-size:13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
        EXPLORE YOUR DASHBOARD
      </a>
    </div>
  `);

  return sendEmail({
    to: user.email,
    subject: '🏋️ Welcome to TITAN FITNESS — Your Journey Begins!',
    html,
  });
};

/**
 * Password reset email
 */
exports.sendPasswordResetEmail = async (user, resetUrl) => {
  const html = wrapEmail(`
    <h2 style="color:#fff;font-size:22px;margin:0 0 15px;">Password Reset Request</h2>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Hi ${user.name}, we received a request to reset your password. Click the button below to create a new password.
    </p>

    <div style="text-align:center;margin:30px 0;">
      <a href="${resetUrl}" style="display:inline-block;background:linear-gradient(135deg,#C0C0C0,#E8E8E8);color:#000;text-decoration:none;padding:14px 35px;border-radius:4px;font-size:13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;">
        RESET YOUR PASSWORD
      </a>
    </div>

    <div style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:15px;margin:20px 0;">
      <p style="color:#666;font-size:12px;margin:0 0 8px;">Or copy and paste this link:</p>
      <p style="color:#C0C0C0;font-size:12px;word-break:break-all;margin:0;">${resetUrl}</p>
    </div>

    <p style="color:#999;font-size:12px;line-height:1.6;margin:20px 0 0;">
      ⏰ This link expires in <strong>10 minutes</strong>.<br>
      If you didn't request this, please ignore this email — your password will remain unchanged.
    </p>
  `);

  return sendEmail({
    to: user.email,
    subject: '🔐 TITAN FITNESS — Password Reset',
    html,
  });
};

/**
 * Booking confirmation email
 */
exports.sendBookingConfirmationEmail = async ({ contactEmail, contactName, trainer, sessionType, date, time }) => {
  const sessionLabels = {
    personal: 'Personal Training',
    consultation: 'Free Consultation',
    group: 'Group Class',
    online: 'Online Session',
  };

  const formattedDate = new Date(date).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const html = wrapEmail(`
    <h2 style="color:#fff;font-size:22px;margin:0 0 15px;">Booking Confirmed! ✅</h2>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Hi ${contactName}, your session has been booked successfully. Here are the details:
    </p>

    <div style="background:#1a1a1a;border:1px solid #2a2a2a;border-radius:8px;padding:20px;margin:20px 0;">
      <p style="color:#C0C0C0;font-size:12px;letter-spacing:2px;text-transform:uppercase;margin:0 0 15px;">Booking Details</p>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="color:#666;font-size:13px;padding:8px 0;border-bottom:1px solid #222;">Session</td>
          <td style="color:#fff;font-size:13px;padding:8px 0;text-align:right;border-bottom:1px solid #222;">${sessionLabels[sessionType] || sessionType}</td>
        </tr>
        <tr>
          <td style="color:#666;font-size:13px;padding:8px 0;border-bottom:1px solid #222;">Trainer</td>
          <td style="color:#fff;font-size:13px;padding:8px 0;text-align:right;border-bottom:1px solid #222;">${trainer}</td>
        </tr>
        <tr>
          <td style="color:#666;font-size:13px;padding:8px 0;border-bottom:1px solid #222;">Date</td>
          <td style="color:#fff;font-size:13px;padding:8px 0;text-align:right;border-bottom:1px solid #222;">${formattedDate}</td>
        </tr>
        <tr>
          <td style="color:#666;font-size:13px;padding:8px 0;">Time</td>
          <td style="color:#C9A84C;font-size:14px;padding:8px 0;text-align:right;font-weight:bold;">${time}</td>
        </tr>
      </table>
    </div>

    <div style="background:#1a1a1a;border:1px solid #C9A84C33;border-radius:8px;padding:15px;margin:20px 0;">
      <p style="color:#C9A84C;font-size:12px;margin:0;">
        📌 Please arrive 10 minutes before your scheduled time. Carry a water bottle and a towel.
      </p>
    </div>

    <p style="color:#999;font-size:12px;margin:15px 0 0;">
      Need to reschedule? Reply to this email or call us at +91 98765 43210.
    </p>
  `);

  return sendEmail({
    to: contactEmail,
    subject: `📅 TITAN FITNESS — Booking Confirmed for ${formattedDate}`,
    html,
  });
};

/**
 * Booking cancellation email
 */
exports.sendBookingCancellationEmail = async ({ contactEmail, contactName, date, time, reason }) => {
  const formattedDate = new Date(date).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const html = wrapEmail(`
    <h2 style="color:#fff;font-size:22px;margin:0 0 15px;">Booking Cancelled</h2>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Hi ${contactName}, your booking for <strong style="color:#fff;">${formattedDate}</strong> at <strong style="color:#fff;">${time}</strong> has been cancelled.
    </p>
    ${reason ? `<p style="color:#999;font-size:13px;margin:0 0 20px;"><strong>Reason:</strong> ${reason}</p>` : ''}
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0;">
      Want to rebook? Visit our website or call us at +91 98765 43210.
    </p>
  `);

  return sendEmail({
    to: contactEmail,
    subject: '❌ TITAN FITNESS — Booking Cancelled',
    html,
  });
};

/**
 * Contact form acknowledgement email
 */
exports.sendContactAcknowledgement = async ({ email, name, subject }) => {
  const html = wrapEmail(`
    <h2 style="color:#fff;font-size:22px;margin:0 0 15px;">We Got Your Message! 📩</h2>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Hi ${name}, thank you for reaching out to TITAN FITNESS. We've received your inquiry regarding <strong style="color:#fff;">${subject || 'General'}</strong>.
    </p>
    <p style="color:#b3b3b3;font-size:14px;line-height:1.7;margin:0 0 20px;">
      Our team will review your message and get back to you within <strong style="color:#C0C0C0;">24 hours</strong>.
    </p>
    <p style="color:#999;font-size:12px;margin:15px 0 0;">
      For urgent inquiries, call us at +91 98765 43210.
    </p>
  `);

  return sendEmail({
    to: email,
    subject: '✅ TITAN FITNESS — We Received Your Message',
    html,
  });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail: exports.sendWelcomeEmail,
  sendPasswordResetEmail: exports.sendPasswordResetEmail,
  sendBookingConfirmationEmail: exports.sendBookingConfirmationEmail,
  sendBookingCancellationEmail: exports.sendBookingCancellationEmail,
  sendContactAcknowledgement: exports.sendContactAcknowledgement,
};
