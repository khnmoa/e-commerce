const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// حماية المسارات
exports.protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ message: 'You are not logged in! Please log in.' });
  }

  // تحقق من التوكن
  const decoded = jwt.verify(token, process.env.JWT_SECRET);

  // جلب المستخدم
  const currentUser = await User.findById(decoded.id);
  if (!currentUser) {
    return res.status(401).json({ message: 'User no longer exists.' });
  }

  req.user = currentUser;
  next();
};

// تحديد الصلاحيات
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'You do not have permission.' });
    }
    next();
  };
};
