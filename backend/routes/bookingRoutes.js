
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

router.post('/', adminController.processTrekBooking);
router.post('/hotel-bookings', adminController.processHotelBooking); // For consistency, keeping original path pattern

module.exports = router;
