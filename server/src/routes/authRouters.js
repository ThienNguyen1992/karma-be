const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");
const { authenticateToken } = require("../middlewares/authMiddleware");
router.post("/register", controller.register);
router.post("/login", controller.login);
router.post("/logout", authenticateToken, controller.logout);
// router.put("/:id", controller.updateProduct);
// router.delete("/:id", controller.deleteProduct);

module.exports = router;
