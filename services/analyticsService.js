const Url = require("../models/Url");
const Click = require("../models/Click");

//gets all URLS belonging to a user
const getUserUrls = async (userId) => {
    const urls = await Url.find({ user: userId });

    return urls;
};

//gets detailed click analysis of a URL
const getUrlClicks = async (urlId, userId, page, limit) => {

    const urls = await Url.findOne({ _id:urlId, user:userId});
    if(!urls){
        throw new Error("URL not found or access denied");
    }
    //pgination concept
    const skip = (page-1) * limit; //calcutes how much of data to skip 
    const clicks = await Click.find({url:urlId}).sort({clickedAt: -1}).skip(skip).limit(limit);

    //counts all record for this URL, so we know how many records exist in TOTAL
    const totalClicks = await Click.countDocuments({url: urlId});
    return {clicks,totalClicks};

}

module.exports = {
    getUserUrls, getUrlClicks
};