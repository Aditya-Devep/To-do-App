const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');

router.post('/signup', authController.signup);
router.post('/verify-signup', authController.verifySignup);
router.post('/login', authController.login);
router.post('/verify-login', authController.verifyLogin);

module.exports = router;