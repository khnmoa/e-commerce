const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'A product must have a name.'], 
      trim: true,
      minlength: [3, 'Product name must be at least 3 characters'],
      maxlength: [100, 'Product name must be less than 100 characters'],
    },

    description: {
      type: String,
      required: [true, 'A product must have a description.'], 
      minlength: [10, 'Description must be at least 10 characters'],
    },

    price: {
      type: Number,
      required: [true, 'A product must have a price.'], 
      min: [0, 'Price must be a positive number'],
    },

    stock_quantity: {
      type: Number,
      default: 0, // ممكن يبقى المنتج مضاف ولسه المخزون صفر حاجه مهمه اعتقد
      min: [0, 'Stock cannot be negative'],
    },

    category_id: {
      type: mongoose.Schema.ObjectId,
      ref: 'Category',
      required: [true, 'A product must belong to a category.'],
    },

    images: [
      {
        type: String,
        default: 'default-product.png',
      },
    ],

    is_active: {
      type: Boolean,
      default: true,
    },

    is_deleted: {
      type: Boolean,
      default: false, // soft delete
      select: false,
    },

    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true, 
  }
);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;
