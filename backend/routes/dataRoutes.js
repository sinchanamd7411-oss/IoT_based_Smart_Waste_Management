const express = require('express');
const { receiveData, getHistory } = require('../controllers/dataController');
const { protect } = require('../middleware/authMiddleware');
const { validateApiKey } = require('../middleware/apiKeyMiddleware');
const router = express.Router();

router.post('/data', validateApiKey, receiveData);
router.get('/history/:userId', protect, getHistory);

module.exports = router;
