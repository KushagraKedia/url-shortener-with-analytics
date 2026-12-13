// Finds the original URL and increments clicks.

const generateShortCode = require("../utils/generateShortCode");
const Url = require("../models/Url");
const Click = require("../models/Click");

const generateShortUrl = async (originalUrl,userId, expiresAt) => { 
     if(!originalUrl){
        throw new Error("Enter a url");
     }
     let shortCode;
     let existingUrl;
     if(expiresAt && new Date(expiresAt) <= new Date()){
        throw new Error("Expiration date must be in the future!");
     }
     do {
        shortCode = generateShortCode();
        existingUrl = await Url.findOne({ shortCode });
    } while (existingUrl);
    const url = await Url.create({
        originalUrl,
        shortCode,
        user: userId,
        expiresAt: expiresAt || null
    });
    return url;
}

const redirectUrl = async (shortCode, referrer) => {
    const url = await Url.findOne({ shortCode });

    if (!url) {
        throw new Error("Short URL not found!");
    }

    if (url.expiresAt && url.expiresAt <= new Date()) {
        throw new Error("This short URL has expired!");
    }

    url.click += 1;
    await url.save();

    // Store click analytics
    await Click.create({
        url: url._id,
        referrer: referrer || "Direct"
    });

    return url.originalUrl;
};

const getUrlById = async (urlId,userId) => {
    const url = await Url.findOne({
        _id:urlId,
        user:userId
    })
    if(!url){
        throw new Error("Url nor found or access denied!");
    }
    return url;
}

const deleteUrl = async (urlId, userId) => {
    const url = await Url.findOne({
        _id:urlId,
        user: userId
    })
    if(!url){
        throw new Error("Url not found or access denied!")
    }
    // Delete all click records associated with this URL
    await Click.deleteMany({ url: urlId });
    // Delete the URL itself
    await Url.deleteOne({ _id: urlId });
}


module.exports = { generateShortUrl,redirectUrl, getUrlById, deleteUrl};