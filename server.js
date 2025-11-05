// server.js
const express = require('express');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const recipeRoutes = require('./routes/recipes');
const uploadRoutes = require('./routes/upload');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

connectDB();

const app = express();
app.use(cors());               // allow requests from your React app
app.use(express.json());       // parse JSON bodies

// serve uploaded images statically (development)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// API routes
app.use('/api/recipes', recipeRoutes);
app.use('/api/upload', uploadRoutes);

// health
app.get('/', (req, res) => res.send('Food blog API running'));

// error middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
