const logger = require('../utils/logger.utils');

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  // تسجيل الخطأ في اللوج
  logger.error(`Error occurred [ ${req.method} ${req.originalUrl} | ${err.message} | stack: ${err.stack} | user ${req.user?.id} ]`);

  // وضع التطوير
  if (process.env.NODE_ENV === 'development') {
    return res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  }

  // وضع الإنتاج
  if (process.env.NODE_ENV === 'production') {
    // لو الخطأ "تشغيلي" (إنتِ عاملاه بـ AppError مثلاً)
    if (err.isOperational) {
      return res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
      });
    }

    // لو الخطأ مش متوقع (bug داخلي)
    console.error('ERROR ', err);
    return res.status(500).json({
      status: 'error',
      message: 'Something went wrong!',
    });
  }

  // لو مفيش NODE_ENV متعرف (default)
  return res.status(err.statusCode).json({
    status: err.status,
    message: err.message,
  });
};
