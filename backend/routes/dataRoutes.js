const express = require('express');
const { receiveData, getHistory } = require('../controllers/dataController');
const router = express.Router();

router.post('/data', receiveData);
router.get('/history/:userId', getHistory);

module.exports = router;
