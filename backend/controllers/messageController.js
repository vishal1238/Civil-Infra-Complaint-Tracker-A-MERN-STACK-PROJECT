const Message = require('../models/Message');

// @desc    Send a message (Contact Form)
// @route   POST /api/messages
// @access  Public
const sendMessage = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        const newMessage = await Message.create({
            name,
            email,
            message,
            user: req.user ? req.user.id : null
        });

        res.status(201).json(newMessage);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const replyToMessage = async (req, res) => {
    try {
        const message = await Message.findById(req.params.id);

        if (!message) {
            return res.status(404).json({ message: 'Message not found' });
        }

        message.adminReply = req.body.reply;
        message.repliedAt = Date.now();
        await message.save();

        res.status(200).json(message);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getUserMessages = async (req, res) => {
    try {
        const messages = await Message.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

const getAllMessages = async (req, res) => {
    try {
        const messages = await Message.find().sort({ createdAt: -1 });
        res.status(200).json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    sendMessage,
    getAllMessages,
    replyToMessage,
    getUserMessages
};
