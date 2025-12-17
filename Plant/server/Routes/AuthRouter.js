const express = require('express');
const { logininValidation, signupValidation, changePasswordValidation, fotgotPasswordValidation, resetPasswordValidation } = require('../Middlewares/AuthMiddleware');
const { login, signup, changePassword, forgotPassword, resetPassword } = require('../Controllers/AuthController');
const router = express.Router();

router.post('/login', logininValidation, login);
router.post('/signup', signupValidation, signup);
router.post('/changePassword/:id', changePasswordValidation, changePassword);
router.post('/forgotPassword', fotgotPasswordValidation, forgotPassword);
router.post('/:userId/resetPassword', resetPasswordValidation, resetPassword);


module.exports = router;
//abc123