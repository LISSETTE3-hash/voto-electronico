const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/votesController');

router.post('/vote', ctrl.createBallot);
router.get('/receipt/:id', ctrl.getReceipt);
router.get('/results', ctrl.getResults);

module.exports = router;
