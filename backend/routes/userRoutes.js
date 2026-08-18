const express = require('express');
const {
  registerUser,
  loginUser,
  logoutUser,
  getUserById,
} = require('../controllers/userController');
const { isAuthenticated } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/user/:id', isAuthenticated, getUserById);

module.exports = router;
