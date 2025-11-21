const express = require("express");
const router = express.Router();
const controller = require("../controllers/categoryControllers");

router.get("/", controller.getAllCategories);

module.exports = router;
