
const mongoose = require("mongoose");

const clickSchema = new mongoose.Schema({
    url: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Url",
        required: true
    },
    clickedAt: {
        type: Date,
        default: Date.now
    },
    referrer: {
        type: String,
        default: "Direct"
    }
});

const Click = mongoose.model("Click", clickSchema);

module.exports = Click;
