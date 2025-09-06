const express = require('express');
const reportController = require('../controllers/report.controller');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();


router.use(authMiddleware.protect);
router.use(authMiddleware.restrictTo('admin'));
router.get('/dashboard', reportController.getDashboardData);
router.get('/sales-overview', reportController.getSalesOverview);
router.get('/product-sales', reportController.getProductSales);
router.get('/top-spenders', reportController.getTopSpendingUsers);
// router.get('/userReport', authorize('admin'), reportController.getUserReport);
// router.get('/salesReport', authorize('admin'), reportController.getSalesReport);
// router.get('/productReport', authorize('admin'), reportController.getProductReport);

module.exports = router;




