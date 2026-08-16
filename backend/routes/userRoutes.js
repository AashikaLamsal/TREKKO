
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Auth
router.post('/login', userController.login);
router.post('/register', userController.register);

// Social (Reviews & Bookmarks)
router.get('/reviews/:trekId', userController.getTrekReviews);
router.post('/reviews', userController.submitReview);
router.get('/bookmarks/:userId', userController.getUserBookmarks);
router.post('/bookmarks', userController.addBookmark);
router.delete('/bookmarks/:userId/:trekId', userController.deleteBookmark);

module.exports = router;
