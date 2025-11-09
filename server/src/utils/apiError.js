class ApiError extends Error {
  constructor(statusCode, message = "Success", errors = [], stack = "") {
    console.log("🚀 ~ ApiError ~ constructor ~ message:", message);
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.data = null;

    this.errors = errors;
    this.success = false;
    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}

module.exports = ApiError;
