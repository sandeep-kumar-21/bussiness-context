const express = require('express');
const router = express.Router();
const { createClaim, getUserClaims } = require('../controllers/claimController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, createClaim).get(protect, getUserClaims);

module.exports = router;