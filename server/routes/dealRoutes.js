const express = require('express');
const router = express.Router();
const { getDeals, getDealById, createDeal } = require('../controllers/dealController');

// Public routes for browsing
router.get('/', getDeals);
router.get('/:id', getDealById);

// Note: In production, you'd protect the POST route with Admin middleware
router.post('/', createDeal);

module.exports = router;