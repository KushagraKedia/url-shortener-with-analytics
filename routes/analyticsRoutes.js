const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {getUserUrlsController} = require("../controllers/analyticsController");

router.get("/my-urls", authMiddleware, getUserUrlsController);

module.exports = router;