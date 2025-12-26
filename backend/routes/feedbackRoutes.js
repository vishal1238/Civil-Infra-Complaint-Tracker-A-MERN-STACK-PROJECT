const express = require('express');
const router = express.Router();

const { submitFeedback, getFeedback, deleteFeedback } = require('../controllers/feedbackController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/:complaintId', protect, submitFeedback);
router.get('/', getFeedback);
router.delete('/:id', protect, admin, deleteFeedback);

module.exports = router;
