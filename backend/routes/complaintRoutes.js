const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const {
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    closeComplaint,
    getComplaintStats,
} = require('../controllers/complaintController');
const { protect, admin } = require('../middleware/authMiddleware');

const upload = require('../middleware/uploadMiddleware');

router.post('/', protect, upload.single('image'), createComplaint);
router.get('/my', protect, getMyComplaints);
router.get('/stats', protect, getComplaintStats);
router.get('/', protect, admin, getAllComplaints);
router.put('/:id/close', protect, admin, closeComplaint);

module.exports = router;
