const Order = require('../models/order.model');
const Product = require('../models/product.model');
const User = require('../models/user.model');
const catchAsync = require('../utils/catch-async.utils');
const AppError = require('../utils/app-erroe.utils');


exports.getSalesOverview = catchAsync(async (req, res, next) => {
  const totalSales = await Order.aggregate([
    {
      $match: { status: 'delivered' }
    },
    {
      $group: {
        _id: null,
        totalSales: { $sum: '$total_price' },
        totalOrders: { $sum: 1 }
      }
    }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      salesOverview: totalSales[0] || { totalSales: 0, totalOrders: 0 }
    }
  });
});


exports.getProductSales = catchAsync(async (req, res, next) => {
  const productSales = await Order.aggregate([
    {
      $unwind: '$items'
    },
    {
      $lookup: {
        from: 'orderitems',
        localField: 'items',
        foreignField: '_id',
        as: 'itemDetails'
      }
    },
    {
      $unwind: '$itemDetails'
    },
    {
      $lookup: {
        from: 'products',
        localField: 'itemDetails.product',
        foreignField: '_id',
        as: 'productDetails'
      }
    },
    {
      $unwind: '$productDetails'
    },
    {
      $group: {
        _id: '$productDetails.name',
        totalQuantitySold: { $sum: '$itemDetails.quantity' },
        totalRevenue: { $sum: { $multiply: ['$itemDetails.price_at_purchase', '$itemDetails.quantity'] } }
      }
    },
    {
      $sort: { totalRevenue: -1 }
    }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      productSales
    }
  });
});


exports.getTopSpendingUsers = catchAsync(async (req, res, next) => {
  const topSpenders = await Order.aggregate([
    {
      $group: {
        _id: '$user',
        totalSpent: { $sum: '$total_price' },
        orderCount: { $sum: 1 }
      }
    },
    {
      $sort: { totalSpent: -1 }
    },
    {
      $lookup: {
        from: 'users',
        localField: '_id',
        foreignField: '_id',
        as: 'userDetails'
      }
    },
    {
      $unwind: '$userDetails'
    },
    {
      $project: {
        _id: 0,
        user: '$userDetails.name',
        email: '$userDetails.email',
        totalSpent: '$totalSpent',
        orderCount: '$orderCount'
      }
    }
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      topSpenders
    }
  });
});exports.getDashboardData = catchAsync(async (req, res, next) => {

  const [
    totalUsers,
    totalProducts,
    totalSales,
    ordersByStatus,
    productSales,
    topSpenders
  ] = await Promise.all([
  
    User.countDocuments(),

    Product.countDocuments(),

    Order.aggregate([
      { $match: { status: 'delivered' } },
      { $group: { _id: null, totalSales: { $sum: '$total_price' }, totalDeliveredOrders: { $sum: 1 } } }
    ]),
 
    Order.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]),

    Order.aggregate([
      { $unwind: '$items' },
      { $lookup: { from: 'orderitems', localField: 'items', foreignField: '_id', as: 'itemDetails' } },
      { $unwind: '$itemDetails' },
      { $lookup: { from: 'products', localField: 'itemDetails.product', foreignField: '_id', as: 'productDetails' } },
      { $unwind: '$productDetails' },
      { $group: { _id: '$productDetails.name', totalQuantitySold: { $sum: '$itemDetails.quantity' }, totalRevenue: { $sum: { $multiply: ['$itemDetails.price_at_purchase', '$itemDetails.quantity'] } } } },
      { $sort: { totalQuantitySold: -1 } },
      { $limit: 5 } 
    ]),
   
    Order.aggregate([
      { $group: { _id: '$user', totalSpent: { $sum: '$total_price' } } },
      { $sort: { totalSpent: -1 } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'userDetails' } },
      { $unwind: '$userDetails' },
      { $project: { _id: 0, user: '$userDetails.name', email: '$userDetails.email', totalSpent: '$totalSpent' } },
      { $limit: 5 } 
    ])
  ]);

  res.status(200).json({
    status: 'success',
    data: {
      totalUsers: totalUsers,
      totalProducts: totalProducts,
      salesOverview: totalSales[0] || { totalSales: 0, totalDeliveredOrders: 0 },
      ordersByStatus: ordersByStatus,
      topSellingProducts: productSales,
      topSpendingUsers: topSpenders
    }
  });
});
