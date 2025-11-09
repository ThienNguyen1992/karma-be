const controller = {};
const ApiError = require("../utils/apiError.js");
const ApiResponse = require("../utils/apiResponse.js");
const { products, categories } = require("../models/index.js");

controller.getAllProducts = (req, res) => {
  let { search, categoryId, minPrice, maxPrice } = req.query;
  let productsList = products;

  if (search) {
    productsList = productsList.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (categoryId) {
    if (isNaN(categoryId)) {
      throw new ApiError(400, "Category must be a number");
    }
    categoryId = parseInt(categoryId);
    productsList = productsList.filter((i) => i.categoryId === categoryId);
  }

  if (minPrice) {
    if (isNaN(minPrice)) {
      throw new ApiError(400, "Min price must be a number");
    }
    minPrice = parseInt(minPrice);
    productsList = productsList.filter((i) => i.price >= minPrice);
  }

  if (maxPrice) {
    if (isNaN(maxPrice)) {
      throw new ApiError(400, "Min price must be a number");
    }
    minPrice = parseInt(minPrice);
    productsList = productsList.filter((i) => i.price <= maxPrice);
  }

  if (productsList.length === 0) {
    console.log("aaaa");
    throw new ApiError(404, "Khong tim thay san pham");
  }

  const responseData = {
    products: productsList,
    filter: {
      search,
      categoryId: categoryId || null,
      minPrice: minPrice || null,
      maxPrice: maxPrice || null,
    },
  };
  res
    .status(200)
    .json(
      new ApiResponse(200, responseData, "Tim danh sach san pham thanh cong")
    );
};
//
controller.getProductById = (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "Id must be a number");
  }

  id = parseInt(id);

  const foundedProduct = products.find((i) => i.id === id);
  if (!foundedProduct) {
    throw new ApiError(404, "Khong tim thay san pham");
  }
  res
    .status(200)
    .json(new ApiResponse(200, foundedProduct, "Tim san pham thanh cong"));
};

//
controller.createProduct = (req, res) => {
  const { name, description, price, categoryId } = req.body;
  if (!name || !description || !price || !categoryId) {
    throw new ApiError(400, "Missing required fields");
  }
  if (isNaN(price)) {
    throw new ApiError(400, "Price must be a number");
  }
  if (isNaN(categoryId)) {
    throw new ApiError(400, "Category must be a number");
  }
  const isExistingCategory = categories.find((i) => i.id === categoryId);
  if (!isExistingCategory) {
    throw new ApiError(400, "Category not found");
  }
  const newProduct = {
    id: products.length + 1,
    name,
    description,
    price,
    categoryId,
  };
  products.push(newProduct);
  res
    .status(201)
    .json(new ApiResponse(201, newProduct, "Them san pham thanh cong"));
};
controller.updateProduct = (req, res) => {
  let { id } = req.params;
  const { name, description, price, categoryId } = req.body;

  if (isNaN(id)) {
    throw new ApiError(400, "Id must be a number");
  }
  id = parseInt(id);
  const product = products.find((i) => i.id === id);
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");
  }

  if (name) product.name = name;
  if (description) product.description = description;
  if (price) {
    if (isNaN(price)) {
      throw new ApiError(400, "Price must be a number");
    }
    product.price = price;
  }
  if (categoryId) {
    if (isNaN(categoryId)) throw new ApiError(400, "Category must be a number");

    product.categoryId = categoryId;
  }

  res
    .status(200)
    .json(new ApiResponse(200, products, "Cap nhat san pham thanh cong"));
};
controller.deleteProduct = (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "Id must be a number");
  }

  id = parseInt(id);
  const product = products.find((i) => i.id === id);
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");
  }
  const index = products.indexOf(product);
  products.splice(index, 1);
  res
    .status(200)
    .json(new ApiResponse(200, products, "Xoa san pham thanh cong"));
};

module.exports = controller;
