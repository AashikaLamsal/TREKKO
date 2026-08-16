
const express = require('express');
const router = express.Router();
const gemController = require('../controllers/gemController');

router.get('/', gemController.getGems);
router.post('/', gemController.addGem);
router.put('/:id', gemController.editGem);
router.delete('/:id', gemController.removeGem);

module.exports = router;
