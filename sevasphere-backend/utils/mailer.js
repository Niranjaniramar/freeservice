const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendConfirmationMail = async (toEmail, name) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: "✅ Registration Successful – SevaSphere",
    html: `
      <h2>Welcome to SevaSphere, ${name}!</h2>
      <p>Your registration was successful.</p>
      <p>Thank you for joining our service platform.</p>
      <br/>
      <b>– Team SevaSphere</b>
    `,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendConfirmationMail;
