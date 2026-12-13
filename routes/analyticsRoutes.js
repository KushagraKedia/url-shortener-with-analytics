const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {getUserUrlsController, getUrlClicksController} = require("../controllers/analyticsController");

router.get("/my-urls", authMiddleware, getUserUrlsController);
router.get("/:urlId/clicks",authMiddleware,getUrlClicksController);

module.exports = router;