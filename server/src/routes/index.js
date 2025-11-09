const express = require("express");
const router = express.Router();

const productRouters = require("./productRouters");

router.use("/products", productRouters);

module.exports = router;
