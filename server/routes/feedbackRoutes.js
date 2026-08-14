const express = require('express');
const router = express.Router();
const { submitFeedback, getRouteFeedback, getAllFeedback, markHelpful } = require('../controllers/feedbackController');

router.get('/', getAllFeedback);
router.post('/', submitFeedback);
router.get('/route/:routeId', getRouteFeedback);
router.patch('/:id/helpful', markHelpful);

module.exports = router;
