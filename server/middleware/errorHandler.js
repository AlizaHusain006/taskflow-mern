const errorHandler = (err, req, res, next) => {
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      message: 'Validation Error',
      errors,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }
if (err.code === 11000) {
    return res.status(409).json({
      message: 'Duplicate key error',
    });
  }

  const isProduction = process.env.NODE_ENV === 'production';
  const statusCode = res.statusCode >= 400 ? res.statusCode : 500;
  res.status(statusCode).json({
    message: isProduction ? 'Internal Server Error' : (err.message || 'Internal Server Error'),
  });
};

module.exports = errorHandler;
