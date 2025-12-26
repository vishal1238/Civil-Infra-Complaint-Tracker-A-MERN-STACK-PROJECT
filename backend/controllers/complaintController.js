const Complaint = require('../models/Complaint');
const User = require('../models/User');

// @desc    Create a new complaint
// @route   POST /api/complaints
// @access  Private
const createComplaint = async (req, res) => {
    const { category, subCategory, phoneNumber, description, location } = req.body;

    if (!category || !subCategory || !phoneNumber || !description || !location) {
        return res.status(400).json({ message: 'Please add all fields' });
    }

    const complaint = await Complaint.create({
        user: req.user.id,
        category,
        subCategory,
        phoneNumber,
        description,
        location,
        image: req.file ? req.file.path : '', // Use local path for now
        status: 'Pending',
    });

    res.status(201).json(complaint);
};

// @desc    Get user's complaints
// @route   GET /api/complaints/my
// @access  Private
const getMyComplaints = async (req, res) => {
    const complaints = await Complaint.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json(complaints);
};

// @desc    Get all complaints (Admin)
// @route   GET /api/complaints
// @access  Private/Admin
const getAllComplaints = async (req, res) => {
    const complaints = await Complaint.find().populate('user', 'name email profilePicture').sort({ createdAt: -1 });
    res.status(200).json(complaints);
};

// @desc    Close a complaint
// @route   PUT /api/complaints/:id/close
// @access  Private/Admin
const closeComplaint = async (req, res) => {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
        return res.status(404).json({ message: 'Complaint not found' });
    }

    complaint.status = 'Closed';
    complaint.resolvedAt = Date.now();

    await complaint.save();

    res.status(200).json(complaint);
};

// @desc    Get complaint statistics (total, pending, closed)
// @route   GET /api/complaints/stats
// @access  Private
const getComplaintStats = async (req, res) => {
    try {
        const total = await Complaint.countDocuments({});
        const pending = await Complaint.countDocuments({ status: 'Pending' });
        const closed = await Complaint.countDocuments({ status: 'Closed' });

        res.status(200).json({
            total,
            pending,
            closed
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching stats' });
    }
};

module.exports = {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    closeComplaint,
    getComplaintStats,
};
