
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController'); // Reusing staff fetch logic

router.get('/', adminController.fetchAllStaff);

module.exports = router;
