
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// Dashboard & Stats
router.get('/stats', adminController.fetchStats);

// Staff Management
router.get('/guides-porters', adminController.fetchAllStaff);
router.post('/guides-porters', adminController.saveStaffMember);
router.put('/guides-porters/:id', adminController.saveStaffMember);
router.delete('/guides-porters/:id', adminController.removeStaffMember);

// Hotels
router.get('/hotels', adminController.fetchAdminHotels);
router.post('/hotels', adminController.saveAdminHotel);
router.put('/hotels/:id', adminController.saveAdminHotel);
router.delete('/hotels/:id', adminController.removeAdminHotel);

// Master Itineraries
router.get('/itineraries', adminController.fetchAdminItineraries);
router.post('/itineraries', adminController.saveAdminItinerary);
router.delete('/itineraries/:id', adminController.removeAdminItinerary);

// User Management
router.get('/users', adminController.fetchAdminUsers);

// Global Bookings
router.get('/bookings', adminController.fetchAdminBookings);
router.patch('/bookings/:id/status', adminController.updateBookingStatus);
router.get('/hotel-bookings', adminController.fetchAdminHotelBookings);
router.patch('/hotel-bookings/:id/status', adminController.updateHotelBookingStatus);

module.exports = router;
