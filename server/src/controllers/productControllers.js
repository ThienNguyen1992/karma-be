const controller = {};
const ApiError = require("../utils/apiError.js");
const ApiResponse = require("../utils/apiResponse.js");
const {
  Product,
  Category,
  Tag,
  Image,
  Review,
  User,
} = require("../models/index.js");
const { Op, or } = require("sequelize");

controller.getAllProducts = async (req, res) => {
  let {
    search,
    categoryId,
    minPrice,
    maxPrice,
    tagId,
    page = 1,
    limit = 10,
    sort = "newest",
  } = req.query;

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const offset = (pageNum - 1) * limitNum;
  let options = {
    where: {},
    limit: limitNum,
    offset: offset,
    include: [
      {
        model: Category,
        attributes: ["name", "id"],
        required: false,
      },
      {
        model: Tag,
        through: {
          attributes: [],
        },
        attributes: ["name", "id"],
        required: false,
      },
    ],
    distinct: true,
  };

  if (search) {
    options.where[Op.or] = [
      { name: { [Op.iLike]: `%${search}%` } },
      { description: { [Op.iLike]: `%${search}%` } },
      { summary: { [Op.iLike]: `%${search}%` } },
    ];
  }

  if (categoryId) {
    if (isNaN(categoryId)) {
      throw new ApiError(400, "Category must be a number");
    }
    categoryId = parseInt(categoryId);
    options.where.categoryId = categoryId;
  }

  if (minPrice || maxPrice) {
    options.where.price = {};

    if (minPrice) {
      if (isNaN(minPrice))
        throw new ApiError(400, "Min price must be a number");
      options.where.price[Op.gte] = Number(minPrice);
    }

    if (maxPrice) {
      if (isNaN(maxPrice))
        throw new ApiError(400, "Max price must be a number");
      options.where.price[Op.lte] = Number(maxPrice);
    }
  }

  if (tagId) {
    if (isNaN(tagId)) {
      throw new ApiError(400, "Tag must be a number");
    }
    tagId = parseInt(tagId);
    options.include[1].where = { tags: { id: tagId } };
    options.include[1].required = true;
  }

  const validSortFields = {
    newest: { sort: "createdAt", order: "desc" },
    price_asc: { sort: "price", order: "asc" },
    price_desc: { sort: "price", order: "desc" },
    name_asc: { sort: "name", order: "asc" },
    name_desc: { sort: "name", order: "desc" },
  };

  if (Object.keys(validSortFields).includes(sort)) {
    const validSort = validSortFields[sort];
    options.order = [[validSort.sort, validSort.order]];
  } else {
    options.order = [["createdAt", "desc"]];
  }
  console.log("🚀 ~ options:", options);

  let { count, rows: products } = await Product.findAndCountAll(options);
  if (!products && products.length === 0) {
    throw new ApiError(404, "Khong tim thay san pham");
  }

  const responseData = {
    products,
    pagination: {
      totalItems: count,
      totalPages: Math.ceil(count / limitNum),
      currentPage: pageNum,
      itemsPerPage: limitNum,
    },
    filter: {
      search,
      categoryId: categoryId || null,
      minPrice: minPrice || null,
      maxPrice: maxPrice || null,
      tagId: tagId || null,
      page: pageNum,
      limit: limitNum,
      sort,
    },
  };
  res
    .status(200)
    .json(
      new ApiResponse(200, responseData, "Tim danh sach san pham thanh cong")
    );
};
//
controller.getProductById = async (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "Id must be a number");
  }

  id = parseInt(id);

  const foundedProduct = await Product.findByPk(id, {
    include: [
      {
        model: Image,
        attributes: ["id", "imagePath", "altText", "displayOrder"],
        order: [["displayOrder", "ASC"]],
      },
      {
        model: Review,
        attributes: ["id", "userId", "title", "rating", "comment"],
        include: [
          {
            model: User,
            attributes: ["id", "firstName", "lastName", "profileImage"],
          },
        ],
        required: false,
        order: [["createdAt", "DESC"]],
      },
      {
        model: Category,
        attributes: ["id", "name"],
        required: false,
      },
      {
        model: Tag,
        through: {
          attributes: [],
        },
        attributes: ["id", "name"],
        required: false,
      },
    ],
  });

  if (!foundedProduct) {
    throw new ApiError(404, "Khong tim thay san pham");
  }
  res
    .status(200)
    .json(new ApiResponse(200, foundedProduct, "Tim san pham thanh cong"));
};

//
controller.createProduct = async (req, res, next) => {
  try {
    const { name, description, price, categoryId, imagePath, summary } =
      req.body;
    if (!name) {
      throw new ApiError(400, "Missing name fields");
    }
    if (!price) {
      throw new ApiError(400, "Missing price fields");
    }

    if (isNaN(price)) {
      throw new ApiError(400, "Price must be a number");
    }
    if (categoryId && isNaN(categoryId)) {
      throw new ApiError(400, "Category must be a number");
    }

    const isExistingCategory = await Category.findByPk(categoryId);
    if (!isExistingCategory) {
      throw new ApiError(400, "Category not found");
    }
    let newProduct = {
      name,
      price,
    };
    if (description) newProduct.description = description;
    if (categoryId) newProduct.categoryId = categoryId;
    if (imagePath) newProduct.imagePath = imagePath;
    if (summary) newProduct.summary = summary;

    newProduct = await Product.create(newProduct);

    return res
      .status(201)
      .json(new ApiResponse(201, newProduct, "them san pham thanh cong"));
  } catch (err) {
    next(err);
  }
};
controller.updateProduct = async (req, res, next) => {
  try {
    let { id } = req.params;
    const { name, description, price, categoryId, imagePath, summary } =
      req.body;
    if (!name) {
      throw new ApiError(400, "Missing name fields");
    }
    if (!price) {
      throw new ApiError(400, "Missing price fields");
    }

    if (isNaN(price)) {
      throw new ApiError(400, "Price must be a number");
    }
    if (categoryId && isNaN(categoryId)) {
      throw new ApiError(400, "Category must be a number");
    }

    const isExistingCategory = await Category.findByPk(categoryId);
    if (!isExistingCategory) {
      throw new ApiError(400, "Category not found");
    }

    id = parseInt(id);
    const product = await Product.findByPk(id);
    if (!product) {
      throw new ApiError(404, "Khong tim thay san pham");
    }
    product.name = name;
    product.description = description;
    product.price = price;
    product.categoryId = categoryId;
    if (imagePath) product.imagePath = imagePath;
    if (summary) product.summary = summary;
    await product.save();
    res
      .status(200)
      .json(new ApiResponse(200, product, "Cap nhat san pham thanh cong"));
  } catch (err) {
    next(err);
  }
};
controller.deleteProduct = async (req, res) => {
  let { id } = req.params;
  if (isNaN(id)) {
    throw new ApiError(400, "Id must be a number");
  }
  id = parseInt(id);
  const product = Product.findByPk(id);
  if (!product) {
    throw new ApiError(404, "Khong tim thay san pham");
  }

  await Product.destroy({ where: { id } });

  res.status(200).json(new ApiResponse(200, null, "Xoa san pham thanh cong"));
};

module.exports = controller;
