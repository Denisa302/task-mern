const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validateMiddleware');

const { registerUser, loginUser, getCurrentUser } = require('../controllers/userController');

router.post('/',
    [
        body('name').trim().notEmpty().withMessage('Name is required'),
        body('email').isEmail().withMessage('Valid email is required'),
        body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    ],
    validate,
    registerUser
);

router.post('/login', loginUser);
router.get('/current', getCurrentUser);

module.exports = router;