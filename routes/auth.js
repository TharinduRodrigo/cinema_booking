const express = require('express');
const router = express.Router();
const { register, login, getCurrentUser } = require('../controllers/authController');
const auth = require('../middleware/auth');
const validate = require('../middleware/validate');
const { registerValidation, loginValidation } = require('../middleware/validationRules');

// Register a new user
router.post('/register', validate(registerValidation), register);

// Login user
router.post('/login', validate(loginValidation), login);

// Get current user (protected route)
router.get('/me', auth, getCurrentUser);

module.exports = router;