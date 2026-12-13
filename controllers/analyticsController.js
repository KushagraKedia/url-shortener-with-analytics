const analyticsService = require("../services/analyticsService");

const getUserUrlsController = async (req, res) => {
    try {
        const userId = req.user.id;

        const urls = await analyticsService.getUserUrls(userId);

        return res.status(200).json({
            success: true,
            totalUrls: urls.length,
            urls: urls
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getUserUrlsController
};