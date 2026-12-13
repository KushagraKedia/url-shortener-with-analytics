const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { createUrlController } = require("../controllers/urlController");

router.post("/create", authMiddleware, createUrlController);

module.exports = router;