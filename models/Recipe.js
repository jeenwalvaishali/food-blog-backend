// models/Recipe.js
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, unique: true, index: true },
  cuisine: { type: String },
  servings: { type: Number },
  prepTime: { type: String },
  cookTime: { type: String },
  ingredients: [{ type: String }],
  directions: { type: String },
  featured: { type: Boolean, default: false }, // ✅ add this line
  imageUrl: { type: String }, // could be "/uploads/..." or a remote URL
  author: { type: String },
}, { timestamps: true });

// simple slug generator
recipeSchema.pre('save', function(next) {
  if (this.title && !this.slug) {
    this.slug = this.title.toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-');
  }
  next();
});

module.exports = mongoose.model('Recipe', recipeSchema);
