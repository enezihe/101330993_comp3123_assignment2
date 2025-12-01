// backend/src/routes/user.routes.js

const express = require('express');
const router = express.Router();

// Import user controller
const { signup, login } = require('../controllers/user.controller');

// POST /api/v1/user/signup  → Create new user
router.post('/signup', signup);

// POST /api/v1/user/login  → Login user
router.post('/login', login);

// Export router
module.exports = router;
