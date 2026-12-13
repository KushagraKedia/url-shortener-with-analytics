const express = require("express");
const routes = express.Router();
const authMiddleware = require("../middleware/authMiddleware");

const {registerController , loginController } = require("../controllers/authController");

routes.post("/register",registerController);
routes.post("/login",loginController);
routes.get("/profile", authMiddleware, (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Access granted",
        user: req.user
    });
});

module.exports = routes;

