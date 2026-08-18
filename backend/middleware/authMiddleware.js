const jwt = require('jsonwebtoken');

// Reads "Authorization: Bearer <token>" and attaches decoded user info to req.user
const isAuthenticated = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ succeeded: false, message: 'Not authorized, no token' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ succeeded: false, message: 'Not authorized, invalid token' });
  }
};

// Same as above but does not block the request if no token is present
const extractUserId = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;
    } catch (err) {
      // ignore invalid token, treat as unauthenticated
    }
  }
  next();
};

module.exports = { isAuthenticated, extractUserId };
