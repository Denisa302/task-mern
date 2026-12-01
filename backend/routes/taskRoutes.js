const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { validate } = require('../middleware/validateMiddleware');
const { protect } = require('../middleware/authMiddleware');

const {
    getTasks,
    setTask,
    updateTask,
    deleteTask
} = require('../controllers/taskControllers');

router.get('/', protect, getTasks);

router.post('/',
    protect,
    [
        body('text').trim().notEmpty().withMessage('Task text is required'),
    ],
    validate,
    setTask
);

router.put('/:id',
    protect,
    [
        body('text').optional().trim().notEmpty().withMessage('Task text cannot be empty'),
    ],
    validate,
    updateTask
);

router.delete('/:id', protect, deleteTask);

module.exports = router;