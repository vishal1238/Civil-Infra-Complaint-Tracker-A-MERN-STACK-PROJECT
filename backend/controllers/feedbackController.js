const Feedback = require('../models/Feedback');
const Complaint = require('../models/Complaint');

// @desc    Submit feedback for a closed complaint
// @route   POST /api/feedback/:complaintId
// @access  Private
const submitFeedback = async (req, res) => {
    const { rating, comment } = req.body;
    const { complaintId } = req.params;

    const complaint = await Complaint.findById(complaintId);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.status !== 'Closed') {
        return res.status(400).json({ message: 'Complaint must be closed to submit feedback' });
    }

    // Check if feedback already exists? 
    // Maybe allow multiple? Spec says "if not already submitted".
    const existingFeedback = await Feedback.findOne({ complaint: complaintId });
    if (existingFeedback) {
        return res.status(400).json({ message: 'Feedback already submitted for this complaint' });
    }

    const feedback = await Feedback.create({
        complaint: complaintId,
        rating,
        comment,
    });

    res.status(201).json(feedback);
};

// @desc    Get all public reviews (approved ones, or all for now)
// @route   GET /api/feedback
// @access  Public
const getFeedback = async (req, res) => {
    // Assuming all feedback is public for now as per "Display approved reviews". 
    // I'll add an "approved" field later if needed, or just show all.
    const feedbacks = await Feedback.find().populate({
        path: 'complaint',
        select: 'category status image',
        populate: {
            path: 'user',
            select: 'name'
        }
    }).sort({ createdAt: -1 });
    res.status(200).json(feedbacks);
};

// @desc    Delete feedback (Admin)
// @route   DELETE /api/feedback/:id
// @access  Private/Admin
const deleteFeedback = async (req, res) => {
    try {
        const feedback = await Feedback.findById(req.params.id);

        if (!feedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }

        await feedback.deleteOne();
        res.status(200).json({ message: 'Feedback removed' });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
};

module.exports = {
    submitFeedback,
    getFeedback,
    deleteFeedback
};
