// Captures the short code from the URL.

const express = require("express");
const router = express.Router();

const { redirectController } = require("../controllers/urlController");

router.get("/:shortCode", redirectController);

module.exports = router;