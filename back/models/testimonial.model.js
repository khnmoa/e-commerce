const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  content: String,
  isApproved: Boolean,
  isSeen: Boolean,
  date: Date,
   rating:String,
});

const Testimonial = mongoose.model('Testimonial', testimonialSchema);


