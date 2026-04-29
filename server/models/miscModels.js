const mongoose = require('mongoose');

const categorySchema = mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  image: { type: String },
});

const allianceSchema = mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String, required: true },
});

const careerSchema = mongoose.Schema({
  title: { type: String, required: true },
  department: { type: String, required: true },
  description: { type: String, required: true },
  requirements: { type: String, required: true },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = {
  Category: mongoose.model('Category', categorySchema),
  Alliance: mongoose.model('Alliance', allianceSchema),
  Career: mongoose.model('Career', careerSchema),
};
