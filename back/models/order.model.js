const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Order must belong to a user.'],
  },
    items: [
    {
      type: mongoose.Schema.ObjectId,
      ref: 'OrderItem',  // هنا بيربط مع OrderItem
      required: true,
    }
  ],
  status: {
    type: String,
    enum: ['pending', 'shipped', 'delivered', 'cancelled'],
    default: 'pending',
  },
  address: {
    type: String,
    required: [true, 'Order must have a shipping address.'],
  },
  reason: {
    type: String,
    trim: true,
    default: '', 
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
});

const Order = mongoose.model('Order', orderSchema);
module.exports = Order;
