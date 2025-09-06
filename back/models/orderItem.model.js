const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.ObjectId,
    ref: 'Product',
    required: [true, 'Order item must have a product ID.'],
  },
  quantity: {
    type: Number,
    required: [true, 'Order item must have a quantity.'],
  },
  price_at_purchase: {
    type: Number,
    required: [true, 'Order item must have a price at time of purchase.'],
  },
});

const OrderItem = mongoose.model('OrderItem', orderItemSchema);
module.exports = OrderItem;