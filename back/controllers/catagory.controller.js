const Category = require('../models/category.model');
const catchAsync = require('../utils/catch-async.utils');
const AppError = require('../utils/app-erroe.utils');


exports.createCategory = catchAsync(async (req, res, next) => {
  const newCategory = await Category.create(req.body);
  res.status(201).json({
    status: 'success',
    data: {
      category: newCategory,
    },
  });
});


exports.getAllCategories = catchAsync(async (req, res, next) => {
  const categories = await Category.find({ is_deleted: false, is_active: true });
  res.status(200).json({
    status: 'success',
    results: categories.length,
    data: {
      categories,
    },
  });
});


exports.getCategory = catchAsync(async (req, res, next) => {
  const category = await Category.findById(req.params.id);
  if (!category || category.is_deleted || !category.is_active) {
    return next(new AppError('No category found with that ID', 404));
  }
  res.status(200).json({
    status: 'success',
    data: {
      category,
    },
  });
});

exports.updateCategory = catchAsync(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!category) {
    return next(new AppError('No category found with that ID', 404));
  }
  res.status(200).json({
    status: 'success',
    data: {
      category,
    },
  });
});

exports.deleteCategory = catchAsync(async (req, res, next) => {
  const category = await Category.findByIdAndUpdate(req.params.id, { is_deleted: true });
  if (!category) {
    return next(new AppError('No category found with that ID', 404));
  }
  res.status(204).json({
    status: 'success',
    data: null,
  });
});