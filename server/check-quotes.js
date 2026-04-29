const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Quote = require('./models/quoteModel');

dotenv.config();

const check = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Quote.countDocuments({});
    console.log('Total quotes in DB:', count);
    const quotes = await Quote.find({});
    console.log('Quotes:', JSON.stringify(quotes, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

check();
