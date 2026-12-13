const Url = require("../models/Url");

const getUserUrls = async (userId) => {
    const urls = await Url.find({ user: userId });

    return urls;
};

module.exports = {
    getUserUrls
};