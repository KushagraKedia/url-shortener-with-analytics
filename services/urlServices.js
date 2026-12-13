// Finds the original URL and increments clicks.

const generateShortCode = require("../utils/generateShortCode");
const Url = require("../models/Url");
const Click = require("../models/Click");

const generateShortUrl = async (originalUrl,userId) => { 
     if(!originalUrl){
        throw new Error("Enter a url");
     }
     let shortCode;
     let existingUrl;
     do {
        shortCode = generateShortCode();
        existingUrl = await Url.findOne({ shortCode });
    } while (existingUrl);
    const url = await Url.create({
        originalUrl,
        shortCode,
        user: userId
    });
    return url;
}

const redirectUrl = async (shortCode, referrer) => {
    const url = await Url.findOne({ shortCode });
    if(!url){
        throw new Error("Short URL not found!");
    }
    url.click += 1;
    await url.save();
    await Click.create({
        url: url._id,
        referrer: referrer || "Direct"
    })
    return url.originalUrl;
}

module.exports = { generateShortUrl,redirectUrl};