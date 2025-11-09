const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || err.status || 500;

  const errorResponse = {
    statusCode,
    message: err.message || "An unexpected error occurred",
    data: err.data || null,
    errors: err.errors || [],
    stack: process.env.NODE_ENV === "development" ? err.stack : "",
  };
  console.error(err);
  res.status(statusCode).json(errorResponse);
};
module.exports = errorHandler;
