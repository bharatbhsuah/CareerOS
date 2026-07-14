const { errorResponse } = require('../utils/api-response');

const notFoundMiddleware = (req, res) => {
  res.status(404).json(errorResponse(`Route not found: ${req.originalUrl}`));
};

const errorMiddleware = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json(
    errorResponse(error.message || 'Something went wrong', error.errors || [])
  );
};

module.exports = {
  errorMiddleware,
  notFoundMiddleware
};
