const express = require("express");
const router = express.Router();

const productRouters = require("./productRouters");
const authRouters = require("./authRouters");
const categoryRouters = require("./categoryRouters");
router.use("/products", productRouters);
router.use("/auth", authRouters);
router.use("/categories", categoryRouters);

module.exports = router;
