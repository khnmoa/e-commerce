const sendEmail = require('../utils/email.utils');

// Controller لإرسال الإيميل
exports.sendEmailController = async (req, res, next) => {
  try {
    await sendEmail({
      to: req.body.to, 
      subject: req.body.subject,
      text: req.body.text,
      html: req.body.html
    });

    res.status(200).json({ message: 'Email sent successfully!' });
  } catch (err) {
    next(err); 
  }
};
//هسيبه للاخر عشان زهقت منه وحواراته كتير 