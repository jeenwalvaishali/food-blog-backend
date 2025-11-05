// routes/recipes.js
const express = require('express');
const router = express.Router();
const {
  getRecipes,
  getRecipeById,
  createRecipe,
  updateRecipe,
  deleteRecipe
} = require('../controllers/recipeController');

// GET all (with search/pagination)
router.get('/', getRecipes);

// GET by id or slug
router.get('/:id', getRecipeById);

// POST create
router.post('/', createRecipe);

// PUT update
router.put('/:id', updateRecipe);

// DELETE
router.delete('/:id', deleteRecipe);

// GET all featured recipes
router.get("/featured", async (req, res) => {
  try {
    const featuredRecipes = await Recipe.find({ featured: true });
    res.json(featuredRecipes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


module.exports = router;
