const express = require('express');
const router = express.Router();
const { sendMessage, getAllMessages, replyToMessage, getUserMessages } = require('../controllers/messageController');
const { protect, admin } = require('../middleware/authMiddleware');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to optionally attach user if token exists
const optionalProtect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
        } catch (error) {
            // Invalid token, just proceed as guest
        }
    }
    next();
};

router.post('/', optionalProtect, sendMessage);
router.get('/', protect, admin, getAllMessages);
router.put('/:id/reply', protect, admin, replyToMessage);
router.get('/my-messages', protect, getUserMessages);

module.exports = router;
