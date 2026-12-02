
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    type: 'OAuth2',
    user: process.env.EMAIL_USER,
    clientId: process.env.CLIENT_ID,
    clientSecret: process.env.CLIENT_SECRET,
    refreshToken: process.env.REFRESH_TOKEN,
  },
});

// Verify email connection
transporter.verify((error, success) => {
  if (error) {
    console.error('Error connecting to email server:', error);
  } else {
    console.log('Email server is ready to send messages');
  }
});

//  function to send email
const sendEmail = async (to, subject, text, html) => {
  const info = await transporter.sendMail({
    from: `"Bank Transaction System" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    text,
    html,
  });

  console.log('Message sent:', info.messageId);
  return info;
};

// Send registration email
async function sendRegistrationEmail(userEmail, name) {
  const subject = 'Welcome to Bank Transaction System!';
  const text = `Hello ${name},

Thank you for registering with our service!

Best regards,
Bank Transaction System`;

  const html = `
    <p>Hello ${name},</p>
    <p>Thank you for registering with our service!</p>
    <p>Best regards,<br>Bank Transaction System</p>
  `;

  return await sendEmail(userEmail, subject, text, html);
}

module.exports = {
  sendEmail,
  sendRegistrationEmail,
};
