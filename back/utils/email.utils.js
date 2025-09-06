const nodemailer = require('nodemailer');
const logger = require('./logger.utils'); // استدعاء اللوجر

// function لإرسال الإيميل
const sendEmail = async (options) => {
  try {
    // 1) transporter (زي البريد اللي هيبعت الرسالة)
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,   // زي smtp.gmail.com
      port: process.env.EMAIL_PORT,   // 465 أو 587
      secure: process.env.EMAIL_PORT == 465, // true لو 465
      auth: {
        user: process.env.EMAIL_USER, // الإيميل اللي هيبعت
        pass: process.env.EMAIL_PASS  // الباسورد أو App password
      }
    });

    // 2) خيارات الإيميل
    const mailOptions = {
      from: `"${process.env.EMAIL_FROM_NAME}" <${process.env.EMAIL_USER}>`,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html
    };

    // 3) إرسال الإيميل
    await transporter.sendMail(mailOptions);

    //  تسجيل نجاح الإرسال
    logger.info(`📧 Email sent to: ${options.to} | subject: ${options.subject}`);

  } catch (err) {
    //  تسجيل الخطأ
    logger.error(` Email sending failed to: ${options.to} | error: ${err.message} | stack: ${err.stack}`);
    throw err; // نرمي الخطأ علشان يتعالج في الـ error handler
  }
};

module.exports = sendEmail;
