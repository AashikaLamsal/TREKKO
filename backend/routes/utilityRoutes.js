
const express = require('express');
const router = express.Router();
const utilityController = require('../controllers/utilityController');

router.get('/categories', utilityController.fetchCategories);
router.get('/search', utilityController.handleSearch);
router.get('/resources', utilityController.fetchResources);

module.exports = router;
