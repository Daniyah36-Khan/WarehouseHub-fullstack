const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/userModel');

const generateToken = (id, userType) => {
  return jwt.sign({ id, userType }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
};

// POST /api/register
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please fill all required fields');
  }
  if (password.length < 4) {
    res.status(400);
    throw new Error('Password must be at least 4 characters');
  }

  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  const newUser = await User.create({ name, email, password });

  const token = generateToken(newUser.id, newUser.userType);
  res.status(201).json({
    succeeded: true,
    message: 'User registered successfully',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      userType: newUser.userType,
      token,
    },
  });
});

// POST /api/login
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ where: { email } });
  if (!user) {
    res.status(400);
    throw new Error('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    res.status(400);
    throw new Error('Invalid email or password');
  }

  if (user.status !== 'active') {
    return res.status(403).json({
      succeeded: false,
      message: 'This account is inactive. Contact an admin.',
    });
  }

  const token = generateToken(user.id, user.userType);
  res.status(200).json({
    succeeded: true,
    message: 'Login successful',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      userType: user.userType,
      token,
    },
  });
});

// POST /api/logout
const logoutUser = (req, res) => {
  // Stateless JWT: logout is handled client-side by discarding the token.
  res.status(200).json({ succeeded: true, message: 'Logout successful' });
};

// GET /api/user/:id
const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const user = await User.findByPk(id, { attributes: { exclude: ['password'] } });
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }
  res.status(200).json({ succeeded: true, data: user });
});

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  getUserById,
};
