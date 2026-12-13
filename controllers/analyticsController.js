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

const getUrlClicksController = async (req,res) => {
    try{
        const {urlId} = req.params;
        const userId = req.user.id;

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(100, parseInt(req.query.limit) || 20);

        const result = await analyticsService.getUrlClicks(urlId,userId,page,limit);
        return res.status(200).json({
            success: true,
            totalClick: result.totalClicks,
            currentPage: page,
            totalPage: Math.ceil(result.totalClicks/limit),
            limit: limit,
            clicks: result.clicks
        })

    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = {
    getUserUrlsController, getUrlClicksController
};