const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {createUrlController,getUrlByIdController, deleteUrlController} = require("../controllers/urlController");

router.post("/create", authMiddleware, createUrlController);

router.get("/:urlId", authMiddleware, getUrlByIdController);

router.delete("/:urlId", authMiddleware, deleteUrlController);

module.exports = router;