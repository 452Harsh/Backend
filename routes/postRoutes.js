// /routes/postRoutes.js
const express = require('express');
const router = express.Router();
const { createPost, getFeed } = require('../controllers/postController');
const protect = require('../middlewares/authMiddleware');

router.post('/', protect, createPost);  // POST /api/posts
router.get('/', getFeed);               // GET  /api/posts

module.exports = router;
