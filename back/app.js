const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/database.config');
const AppError = require('./utils/app-erroe.utils'); 
const globalErrorHandler = require('./middleware/errol-handling.middleware'); 
const cors = require('cors');




// ثم إضافة المسار

// Routers
const productRouter = require('./routes/product.routes');
const authRouter = require('./routes/auth.routes');
const userRouter = require('./routes/user.routes');
const categoryRoutes = require('./routes/category.routes');
const orderRouter = require('./routes/order.routes');
const reportRouter = require('./routes/report.routes');
const emailRoutes = require('./routes/email.routes');

// Load environment variables
dotenv.config({ path: './.env' });

const app = express();

// Connect to DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/users', userRouter);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/products', productRouter);
app.use('/api/v1/orders', orderRouter);
app.use('/api/v1/reports', reportRouter);
app.use('/api/email', emailRoutes);
// Test Route
app.post('/send', (req, res) => {
  const { to, subject, message } = req.body;
  if (!to || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }
  res.json({ success: true, msg: 'Message received successfully' });
});

// Handle not found routes
app.use((req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server`, 404));
});

// Global Error Handler
app.use(globalErrorHandler);

// Server Listen
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
