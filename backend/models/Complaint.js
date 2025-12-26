const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    category: {
        type: String,
        enum: ['Road', 'Water', 'Electricity', 'Sanitation', 'Others'],
        required: true,
    },
    subCategory: {
        type: String,
        required: true,
    },
    phoneNumber: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    image: {
        type: String, // Path to local file
        default: '',
    },
    status: {
        type: String,
        enum: ['Pending', 'Closed'],
        default: 'Pending',
    },
    resolvedAt: {
        type: Date,
    },
}, {
    timestamps: true,
});

const Complaint = mongoose.model('Complaint', complaintSchema);
module.exports = Complaint;
