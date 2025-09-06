const express = require('express');
const categoryController = require('../controllers/catagory.controller');
const authMiddleware = require('../middleware/auth.middleware')
const router = express.Router();




router
  .route('/')
  .get(categoryController.getAllCategories)
  .post(authMiddleware.protect, authMiddleware.restrictTo('admin'), categoryController.createCategory);

router
  .route('/:id')
  .get(categoryController.getCategory)
  .patch(authMiddleware.protect, authMiddleware.restrictTo('admin'), categoryController.updateCategory)
  .delete(authMiddleware.protect, authMiddleware.restrictTo('admin'), categoryController.deleteCategory);

module.exports = router;