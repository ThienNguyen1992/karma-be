const jwt = require("jsonwebtoken");

const AptError = require("../utils/apiError");

const { User } = require("../models");
const { isBlacklisted } = require("../utils/blackListToken");

const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token) {
      throw new AptError(401, "Unauthorized");
    }

    if (isBlacklisted(token)) {
      throw new AptError(401, "Token is blacklisted");
    }
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "random_string"
    );
    const user = await User.findByPk(decoded.id, {
      attributes: {
        exclude: ["password"],
      },
    });
    if (!user) {
      throw new AptError(401, "User not found");
    }
    req.user = user;
    req.token = token;
    next();
  } catch (err) {
    if (err.name === "JsonWebTokenError") {
    } else if (err.name === "TokenExpiredError") {
      err = new AptError(401, "Token expired");
    }
    next(err);
  }
};

const requireAdmin = async (req, res, next) => {
  try {
    if (!req.user) {
      throw new AptError(401, "Unauthorized");
    }
    if (req.user?.role !== "Admin") {
      throw new AptError(403, "Forbidden");
    }
    next();
  } catch (err) {
    next(err);
  }
};

module.exports = { authenticateToken, requireAdmin };
