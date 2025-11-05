// scripts/seedRecipes.js
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Recipe = require("../models/Recipe");

dotenv.config();

// Helper function to generate unique slugs
const slugify = (text) =>
  text
    .toString()
    .toLowerCase()
    .replace(/\s+/g, "-")        // Replace spaces with -
    .replace(/[^\w\-]+/g, "")    // Remove all non-word chars
    .replace(/\-\-+/g, "-")      // Replace multiple - with single -
    .replace(/^-+/, "")           // Trim - from start
    .replace(/-+$/, "");          // Trim - from end

const recipes = [
  {
    title: "Paneer Sandwich",
    slug: slugify("Paneer Sandwich"),
    description: "A spicy and flavorful paneer sandwich with cheese, capsicum, onions, and a blend of Indian spices.",
    imageUrl: "/uploads/paneer-sandwich.jpg",
    ingredients: [
      "Paneer",
      "Green coriander",
      "Mozzarella cheese",
      "Red and green capsicum (finely chopped, small quantity)",
      "Onion (finely chopped, small quantity)",
      "Dijon mustard (slight amount)",
      "Sriracha mayo",
      "Red chili powder",
      "Red chili oil",
      "Italian seasoning",
      "Parsley",
      "Tandoori masala",
      "Chaat masala",
      "Jeera powder (small amount)",
      "Salt",
      "Garlic powder",
      "Onion powder"
    ],
    instructions: "Assemble the sandwich with paneer, vegetables, cheese, and sauces. Sprinkle all seasonings and spices as desired. Grill or toast until golden and serve hot.",
    featured: true
  },
  {
    title: "Mediterranean Salad Pasta with Chickpea and Tofu",
    slug: slugify("Mediterranean Salad Pasta with Chickpea and Tofu"),
    description: "A protein-packed Mediterranean salad with pasta, chickpeas, and sautéed tofu in a zesty dressing.",
    imageUrl: "/uploads/mediterranean-salad.jpg",
    ingredients: [
      "Boiled pasta",
      "Boiled chickpeas",
      "Tofu",
      "Olive oil",
      "Green and red peppers",
      "Onion",
      "Garlic powder",
      "Black pepper",
      "Dijon mustard",
      "Lemon juice",
      "Water"
    ],
    instructions: "Sauté green and red peppers in olive oil. Add fried tofu, boiled chickpeas, and pasta. Mix Dijon mustard, lemon juice, olive oil, and water in a bowl and add to the sautéed vegetables. Toss everything together and serve.",
    featured: true
  },
  {
    title: "Chinese Bowl",
    slug: slugify("Chinese Bowl"),
    description: "A flavorful Chinese-inspired vegetable bowl with edamame, corn, and a spicy peanut-sesame sauce.",
    imageUrl: "/uploads/chinese-bowl.jpg",
    ingredients: [
      "Sesame oil (raw)",
      "Avocado oil",
      "Garlic",
      "Vegetables: green and red peppers, onions",
      "Edamame",
      "Corn",
      "Onion powder",
      "Ginger powder",
      "Black pepper",
      "Peanut powder",
      "Salt",
      "Roasted sesame oil",
      "Sriracha",
      "Soy sauce",
      "Vinegar",
      "Black sesame seeds"
    ],
    instructions: "Heat sesame and avocado oil, sauté garlic and vegetables. Add onion powder, ginger powder, black pepper, peanut powder, and salt. Stir in roasted sesame oil, Sriracha, soy sauce, and vinegar. Finish with black sesame seeds and serve hot.",
    featured: true
  },
  {
    title: "Pesto Avocado Sandwich",
    slug: slugify("Pesto Avocado Sandwich"),
    description: "A wholesome sandwich with creamy avocado, homemade pesto, and confit tomatoes for a healthy and flavorful meal.",
    imageUrl: "/uploads/pesto-avocado-sandwich.jpg",
    ingredients: [
      "Basil",
      "Pine nuts or walnuts (or cashews)",
      "Olive oil",
      "Garlic",
      "Parmesan (optional)",
      "Lemon juice",
      "Salt",
      "Pepper",
      "Cherry tomatoes (sweet and sour)",
      "Black pepper",
      "Chili flakes",
      "Salt",
      "Garlic powder",
      "Dry basil seasoning",
      "Olive oil"
    ],
    instructions: "For pesto, blend basil, nuts, garlic, Parmesan (optional), lemon juice, and olive oil until smooth. For confit tomatoes, sauté cherry tomatoes with olive oil and seasonings until soft but whole. Toast bread, spread pesto, layer mashed avocado and microgreens on one slice, add confit tomatoes, and assemble the sandwich.",
    featured: true
  }
];

const seedRecipes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("MongoDB connected!");

    // Optional: clear existing recipes
    await Recipe.deleteMany();
    console.log("Existing recipes cleared.");

    // Insert new recipes
    await Recipe.insertMany(recipes);
    console.log("✅ Featured recipes seeded successfully!");

    process.exit();
  } catch (err) {
    console.error("Error seeding recipes:", err);
    process.exit(1);
  }
};

seedRecipes();
