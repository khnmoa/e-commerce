const Order = require('../models/order.model');
const OrderItem = require('../models/orderItem.model');
const Product = require('../models/product.model');
const OrderHistory = require('../models/orderHistory.model');
const catchAsync = require('../utils/catch-async.utils');
const AppError = require('../utils/app-erroe.utils');


exports.createOrder = catchAsync(async (req, res, next) => {
  const { items: requestedItems, address } = req.body;

  if (!address || !requestedItems || requestedItems.length === 0) {
    return next(new AppError('Please provide a shipping address and at least one product.', 400));
  }

  const orderItemIDs = [];
  let total_price = 0;

 
  for (const item of requestedItems) {
    const product = await Product.findById(item.product_id);

    if (!product || product.is_deleted || !product.is_active) {
      return next(new AppError(`Product with ID ${item.product_id} not found or inactive.`, 404));
    }

    const newOrderItem = await OrderItem.create({
      product: product._id,
      quantity: item.quantity,
      price_at_purchase: product.price,
    });

    orderItemIDs.push(newOrderItem._id);
    total_price += product.price * item.quantity;
  }


  const newOrder = await Order.create({
    user: req.user.id,
    items: orderItemIDs,
    address,
    total_price,
  });


  await OrderHistory.findOneAndUpdate(
    { user: req.user.id },
    { $push: { orders: newOrder._id } },
    { new: true, upsert: true }
  );

  res.status(201).json({
    status: 'success',
    data: { order: newOrder },
  });
});

exports.getMyOrders = catchAsync(async (req, res, next) => {
  const orders = await Order.find({ user: req.user.id }).populate({
    path: 'items',
    populate: { path: 'product', select: 'name price' },
  });

  res.status(200).json({
    status: 'success',
    results: orders.length,
    data: { orders },
  });
});

exports.getOrder = catchAsync(async (req, res, next) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user.id }).populate({
    path: 'items',
    populate: { path: 'product', select: 'name price' },
  });

  if (!order) {
    return next(new AppError('No order found with that ID for this user', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { order },
  });
});


exports.cancelOrder = catchAsync(async (req, res, next) => {
  const { reason } = req.body;
  if (!reason) {
    return next(new AppError('Please provide a reason for cancellation.', 400));
  }

  const order = await Order.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id, status: { $in: ['pending', 'shipped'] } },
    { status: 'cancelled', reason },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError('Cannot cancel this order. It might be already delivered or does not exist.', 400));
  }

  res.status(200).json({
    status: 'success',
    data: { order },
  });
});

exports.updateOrderStatus = catchAsync(async (req, res, next) => {
  const { status } = req.body;

  if (!status) {
    return next(new AppError('Please provide a new status.', 400));
  }

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true, runValidators: true }
  );

  if (!order) {
    return next(new AppError('No order found with that ID', 404));
  }

  res.status(200).json({
    status: 'success',
    data: { order },
  });
});


exports.getOrderHistory = catchAsync(async (req, res, next) => {
  const userHistory = await OrderHistory.findOne({ user: req.user.id }).populate({
    path: 'orders',
    populate: { path: 'items', populate: { path: 'product', select: 'name price' } },
  });

  if (!userHistory) {
    return next(new AppError('No order history found for this user', 404));
  }

  res.status(200).json({
    status: 'success',
    results: userHistory.orders.length,
    data: { orders: userHistory.orders },
  });
});
