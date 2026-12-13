const urlServices = require("../services/urlServices");

const createUrlController = async (req,res) => {
    try{
        const { originalUrl, expiresAt } = req.body;
        const userid = req.user.id;
        const url = await urlServices.generateShortUrl(originalUrl, userid, expiresAt);

        const shortUrl = `${process.env.BASE_URL}/${url.shortCode}`;
        return res.status(201).json({
            success: true,
            message: "Short URL created successfully",
            originalUrl: url.originalUrl,
            shortCode: url.shortCode,
            shortUrl: shortUrl
        });
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// Handles the request and sends the redirect response.
const redirectController = async (req,res) => {
    try{
        const { shortCode } = req.params;
        const referrer = req.get("Referer");
        console.log("Received referrer:", referrer);
        const originalUrl = await urlServices.redirectUrl(shortCode, referrer);
        return res.redirect(originalUrl);
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getUrlByIdController = async (req, res) => {
    console.log("GET URL CONTROLLER CALLED");

    try {
        const { urlId } = req.params;
        const userId = req.user.id;

        const url = await urlServices.getUrlById(urlId, userId);

        return res.status(200).json({
            success: true,
            url
        });

    } catch (error) {
        console.log("ERROR:", error);
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

const deleteUrlController = async (req,res) => {
    try{
        const {urlId} = req.params;
        const userId = req.user.id;

        await urlServices.deleteUrl(urlId,userId);

        return res.status(200).json({
            success: true,
            message: "URL deleted successfully"
        });

    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

module.exports = { createUrlController, redirectController, getUrlByIdController, deleteUrlController};