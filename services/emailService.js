const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.send = async (to, subject, html) => {
  await transporter.sendMail({
    from: `"NibssByPhoenix Bank" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html
  });
};

// Email templates
exports.creditTemplate = (amount) => `
  <h2>Credit Alert</h2>
  <p>You received ₦${amount}</p>
`;
// You can add more templates as needed
exports.debitTemplate = (amount) => `
  <h2>Debit Alert</h2>
  <p>You sent ₦${amount}</p>
`;
