// controllers/recipeController.js
const Recipe = require('../models/Recipe');

// GET /api/recipes?search=&cuisine=&page=&limit=
const getRecipes = async (req, res, next) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search ? { title: { $regex: req.query.search, $options: 'i' } } : {};
    const cuisine = req.query.cuisine ? { cuisine: req.query.cuisine } : {};

    const filter = { ...search, ...cuisine };
    const count = await Recipe.countDocuments(filter);
    const recipes = await Recipe.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({ recipes, page, pages: Math.ceil(count / limit) });
  } catch (err) { next(err); }
};

const getRecipeById = async (req, res, next) => {
  try {
    const idOrSlug = req.params.id;
    let recipe = null;
    if (mongooseIsObjectId(idOrSlug)) {
      recipe = await Recipe.findById(idOrSlug);
    }
    if (!recipe) {
      recipe = await Recipe.findOne({ slug: idOrSlug });
    }
    if (recipe) return res.json(recipe);
    res.status(404);
    throw new Error('Recipe not found');
  } catch (err) { next(err); }
};

const createRecipe = async (req, res, next) => {
  try {
    const body = req.body;

    // normalize ingredients if user sends a string
    let ingredients = body.ingredients || [];
    if (typeof ingredients === 'string') {
      // split by newline or comma
      ingredients = ingredients.split(/\r?\n|,/).map(s => s.trim()).filter(Boolean);
    }

    const recipe = new Recipe({
      title: body.title,
      cuisine: body.cuisine,
      servings: body.servings,
      prepTime: body.prepTime,
      cookTime: body.cookTime,
      ingredients,
      directions: body.directions,
      imageUrl: body.imageUrl,
      author: body.author || 'Anonymous'
    });

    const created = await recipe.save();
    res.status(201).json(created);
  } catch (err) { next(err); }
};

const updateRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) { res.status(404); throw new Error('Recipe not found'); }

    const body = req.body;
    recipe.title = body.title || recipe.title;
    recipe.cuisine = body.cuisine || recipe.cuisine;
    recipe.servings = body.servings || recipe.servings;
    recipe.prepTime = body.prepTime || recipe.prepTime;
    recipe.cookTime = body.cookTime || recipe.cookTime;
    recipe.ingredients = Array.isArray(body.ingredients) ? body.ingredients : (typeof body.ingredients === 'string' ? body.ingredients.split(/\r?\n|,/).map(s=>s.trim()).filter(Boolean) : recipe.ingredients);
    recipe.directions = body.directions || recipe.directions;
    recipe.imageUrl = body.imageUrl || recipe.imageUrl;
    recipe.author = body.author || recipe.author;

    const updated = await recipe.save();
    res.json(updated);
  } catch (err) { next(err); }
};

const deleteRecipe = async (req, res, next) => {
  try {
    const recipe = await Recipe.findById(req.params.id);
    if (!recipe) { res.status(404); throw new Error('Recipe not found'); }
    await recipe.remove();
    res.json({ message: 'Recipe removed' });
  } catch (err) { next(err); }
};

// small helper to detect ObjectId (avoid requiring mongoose in this file)
function mongooseIsObjectId(id) {
  return /^[0-9a-fA-F]{24}$/.test(id);
}

module.exports = { getRecipes, getRecipeById, createRecipe, updateRecipe, deleteRecipe };
