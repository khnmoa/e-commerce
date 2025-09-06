const express = require('express');
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

// كل المسارات تتطلب تسجيل دخول
router.use(authMiddleware.protect);

// إنشاء طلب جديد + الحصول على طلباتي
router
  .route('/')
  .post(orderController.createOrder)
  .get(orderController.getMyOrders);

// جلب تفاصيل طلب معين
router
  .route('/:id')
  .get(orderController.getOrder);

// إلغاء الطلب
router.patch('/:id/cancel', orderController.cancelOrder);

// مسار للمدير فقط لتحديث حالة الطلب
router.patch('/:id/status', authMiddleware.restrictTo('admin'), orderController.updateOrderStatus);

// مسار جديد لجلب تاريخ الطلبات
router.get('/history', orderController.getOrderHistory);

module.exports = router;
