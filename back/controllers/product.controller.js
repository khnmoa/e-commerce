const Product = require('../models/product.model');
const catchAsync = require('../utils/catch-async.utils');
const AppError = require('../utils/app-erroe.utils');


exports.getAllProducts = catchAsync(async (req, res, next) => {
  const products = await Product.find({ is_deleted: false, is_active: true }).populate({
    path: 'category_id',
    select: 'name -_id',
  });

  res.status(200).json({
    status: 'success',
    results: products.length,
    data: { products },
  });
});


exports.getProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findById(req.params.id).populate({
    path: 'category_id',
    select: 'name',
  });

  if (!product || product.is_deleted || !product.is_active) {
    return next(new AppError('No product found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { product },
  });
});


exports.createProduct = catchAsync(async (req, res, next) => {
  const newProduct = await Product.create(req.body);

  res.status(201).json({
    status: 'success',
    data: { product: newProduct },
  });
});


exports.updateProduct = catchAsync(async (req, res, next) => {

  const { is_deleted, is_active, ...allowedUpdates } = req.body;

  const product = await Product.findByIdAndUpdate(req.params.id, allowedUpdates, {
    new: true,
    runValidators: true,
  });

  if (!product || product.is_deleted) {
    return next(new AppError('No product found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { product },
  });
});

// حذف منتج (Soft Delete)  مس مسح عشان ميتفعش يكون مسح مش عايزه انسي الحته ديه تاني لازم افضل افتكر عشان الوقت 
exports.deleteProduct = catchAsync(async (req, res, next) => {
  const product = await Product.findByIdAndUpdate(
    req.params.id,
    { is_deleted: true },
    { new: true }
  );

  if (!product) {
    return next(new AppError('No product found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    message: 'Product deleted successfully (soft delete)',
    data: null,
  });
});
