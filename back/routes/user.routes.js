const express = require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middleware/auth.middleware');
const authController = require('../controllers/auth.controller');


const router = express.Router();

 router.post('/signup', authController.signup);
  router.post('/login', authController.login);  
router.use(authMiddleware.protect);
router.get('/me', userController.getMe, userController.getUser);
router.patch('/updateMe', userController.updateMe);
router.delete('/deleteMe', userController.deleteMe);

router
  .route('/:id')
  .get(userController.getUser);



module.exports = router;
// قسم الملحوظات عشان  هنسي 

//me بيرجع بيانات المستخدم الحالي (اللي عامل login).
// ده لتحديث بيانات المستخدم (زي الاسم أو الإيميل مثلاً).
//حاجه مهمه ده soft delete يعني هيخفي مش هيمسح 