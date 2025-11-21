const controller = {};
const ApiError = require("../utils/apiError.js");
const ApiResponse = require("../utils/apiResponse.js");
const { Product, Category, Tag } = require("../models/index.js");

controller.getAllCategories = async (req, res) => {
  const options = {
    attributes: ["name", "id"],
    include: [{ model: Product, attributes: ["id"] }],
  };
  const categories = await Category.findAll(options);
  res.status(200).json(new ApiResponse(200, categories, null));
};

module.exports = controller;
