const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found - ${req.originalUrl}`));
};

// asyncHandler forwards thrown errors here via next(err)
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  res.status(statusCode).json({
    succeeded: false,
    message: err.message || 'Server error',
  });
};

module.exports = { notFound, errorHandler };
