
const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail', // or your preferred email service
  auth: {
    user: process.env.ALERT_EMAIL_USER,
    pass: process.env.ALERT_EMAIL_PASS,
  },
});

exports.sendAlertEmail = async ({ apiName, statusCode, error }) => {
  const mailOptions = {
    from: `"API Monitor" <${process.env.ALERT_EMAIL_USER}>`,
    to: process.env.ALERT_EMAIL_RECEIVER,
    subject: `❌ API Failure Alert: ${apiName}`,
    html: `
      <h3>🚨 API Monitoring Alert</h3>
      <p><strong>API:</strong> ${apiName}</p>
      <p><strong>Status Code:</strong> ${statusCode}</p>
      <p><strong>Error:</strong> ${error}</p>
      <p><em>Time:</em> ${new Date().toLocaleString()}</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`[Alert] 📧 Email sent for ${apiName}`);
  } catch (err) {
    console.error('[Alert] ❌ Failed to send email:', err.message);
  }
};
