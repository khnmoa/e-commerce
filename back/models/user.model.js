const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please tell us your name!'],
     trim:true
  },
  email: {
    type: String,
    required: [true, 'Please provide your email!'],
    unique: true,
    lowercase: true,

trim:true,
},
  phone: {
    type: String,
      match: [/^01[0-2,5]{1}[0-9]{8}$/],
       minlength: [11],
  maxlength: [11]
   
  },
  address: {
    type: String,
    // required: [true, 'Please provide your address!'],
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user',
  },
  password: {
    type: String,
    required: [true, 'Please provide a password!'],
    minlength: 6,
    
  },
  passwordConfirm: {
    type: String,
    // required: [true, 'Please confirm your password!'],
    validate: {
      validator: function (el) {
        return el === this.password;
      },
      message: 'Passwords are not the same!',
    },
  },
  is_active: {
    type: Boolean,
    default: true,
    select: false,
  },}, 
{timestamps:true});


// Pre-save middleware لتشفير كلمة المرور
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) next();
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordConfirm = undefined;
  next();
});
userSchema.methods.correctPassword = async function(inputPassword) {
  return  await bcrypt.compare(inputPassword,this.password);
}

userSchema.pre(/^find/, function (next) {
  this.find({ active: { $ne: false } });
  next();
});
module.exports= mongoose.model('User',userSchema);

   



