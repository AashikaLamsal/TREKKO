
const express = require('express');
const router = express.Router();
const itineraryController = require('../controllers/itineraryController');

router.get('/:userId', itineraryController.fetchUserItinerary);
router.post('/:userId', itineraryController.saveUserItinerary);
router.post('/save-plan', itineraryController.updateCustomPlan);

module.exports = router;
