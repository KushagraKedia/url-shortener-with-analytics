const urlService = require("../services/urlServices");

const createUrlController = async (req,res) => {
    try{
        const { originalUrl } = req.body;
        const userid = req.user.id;
        const url = await urlService.generateShortUrl(originalUrl, userid);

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
        const originalUrl = await urlService.redirectUrl(shortCode, referrer);
        return res.redirect(originalUrl);
    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}
module.exports = { createUrlController, redirectController };