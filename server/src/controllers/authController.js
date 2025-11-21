const controller = {};
const ApiError = require("../utils/apiError");
const ApiResponse = require("../utils/apiResponse");
const { User } = require("../models");
const { Op } = require("sequelize");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { addToBlacklist } = require("../utils/blackListToken");
controller.register = async (req, res) => {
  const { firstName, lastName, password, confirmPassword, email, phoneNumber } =
    req.body;

  if (!email || !firstName || !lastName || !password || !confirmPassword) {
    throw new ApiError(400, "Missing fields");
  }

  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(email)) {
    throw new ApiError(400, "Invalid email");
  }

  if (password.lastName < 6) {
    throw new ApiError(400, "Password must be at least 6 characters");
  }

  if (confirmPassword !== password) {
    throw new ApiError(400, "Password does not match");
  }

  const existingUser = await User.findOne({
    where: {
      [Op.or]: [{ email }],
    },
  });
  if (existingUser) {
    throw new ApiError(400, "Email already exists");
  }

  const hashPassword = await bcrypt.hash(password, 10);
  const newUser = await User.create({
    firstName,
    lastName,
    password: hashPassword,
    email,
    phoneNumber,
    role: "User",
  });

  const userResponse = {
    ...newUser.toJSON(),
  };
  delete userResponse.password;
  res
    .status(200)
    .json(new ApiResponse(200, userResponse, "Register successfully"));
};

controller.login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new ApiError(400, "Missing fields");
  }

  const user = await User.findOne({
    where: {
      email,
    },
  });

  if (!user) {
    throw new ApiError(401, "User not found");
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Wrong password");
  }

  const token = jwt.sign(
    {
      id: user.id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET || "random_string",
    { expiresIn: "1d" }
  );

  const userResponse = {
    ...user.toJSON(),
  };
  delete userResponse.password;

  res
    .status(200)
    .json(
      new ApiResponse(200, { ...userResponse, token }, "Login successfully")
    );
};

controller.logout = async (req, res) => {
  const token = req.token;
  console.log("🚀 ~ token:", token);
  if (!token) {
    throw new ApiError(400, null, "Unauthorized");
  }

  addToBlacklist(token);

  res.status(200).json(new ApiResponse(200, null, "Logout successfully"));
};
module.exports = controller;
