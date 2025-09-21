const { body } = require('express-validator');

exports.registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Username must be at least 3 characters long'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
];

exports.loginValidation = [
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid email'),
  body('password')
    .exists()
    .withMessage('Password is required')
];

exports.movieValidation = [
  body('title')
    .trim()
    .notEmpty()
    .withMessage('Movie title is required'),
  body('synopsis')
    .trim()
    .notEmpty()
    .withMessage('Movie synopsis is required'),
  body('imageUrl')
    .trim()
    .isURL()
    .withMessage('Valid image URL is required'),
  body('duration')
    .isInt({ min: 1 })
    .withMessage('Valid duration in minutes is required')
];

exports.bookingValidation = [
  body('showTimeId')
    .notEmpty()
    .withMessage('Show time is required'),
  body('seats')
    .isArray()
    .withMessage('Seats must be an array')
    .notEmpty()
    .withMessage('At least one seat is required')
];