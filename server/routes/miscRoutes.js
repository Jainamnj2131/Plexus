const express = require('express');
const router = express.Router();
const {
  createQuote,
  getQuotes,
  updateQuoteStatus,
  getCategories,
  createCategory,
  getAlliances,
  createAlliance,
  getCareers,
  getAllCareers,
  createCareer,
} = require('../controllers/miscController');
const { protect, admin } = require('../middleware/authMiddleware');

// Quotes
router.route('/quotes').post(createQuote).get(protect, admin, getQuotes);
router.route('/quotes/:id').put(protect, admin, updateQuoteStatus);

// Categories
router.route('/categories').get(getCategories).post(protect, admin, createCategory);

// Alliances
router.route('/alliances').get(getAlliances).post(protect, admin, createAlliance);

// Careers
router.route('/careers').get(getCareers).post(protect, admin, createCareer);
router.route('/careers/all').get(protect, admin, getAllCareers);

module.exports = router;
