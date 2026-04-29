const Quote = require('../models/quoteModel');
const { Category, Alliance, Career } = require('../models/miscModels');

// Quotes
const createQuote = async (req, res) => {
  const quote = await Quote.create(req.body);
  res.status(201).json(quote);
};

const getQuotes = async (req, res) => {
  const quotes = await Quote.find({}).populate('product', 'name');
  res.json(quotes);
};

const updateQuoteStatus = async (req, res) => {
  const quote = await Quote.findById(req.params.id);
  if (quote) {
    quote.status = req.body.status || quote.status;
    const updatedQuote = await quote.save();
    res.json(updatedQuote);
  } else {
    res.status(404).json({ message: 'Quote not found' });
  }
};

// Categories
const getCategories = async (req, res) => {
  const categories = await Category.find({});
  res.json(categories);
};

const createCategory = async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json(category);
};

// Alliances
const getAlliances = async (req, res) => {
  const alliances = await Alliance.find({});
  res.json(alliances);
};

const createAlliance = async (req, res) => {
  const alliance = await Alliance.create(req.body);
  res.status(201).json(alliance);
};

// Careers
const getCareers = async (req, res) => {
  const careers = await Career.find({ isActive: true });
  res.json(careers);
};

const getAllCareers = async (req, res) => {
  const careers = await Career.find({});
  res.json(careers);
};

const createCareer = async (req, res) => {
  const career = await Career.create(req.body);
  res.status(201).json(career);
};

module.exports = {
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
};
