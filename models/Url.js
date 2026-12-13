const mongoose = require("mongoose");

const urlSchema = new mongoose.Schema({
    originalUrl: {
        type: String,
        required: true
    },shortCode: {
        type: String,
        required: true,
        unique: true
    },user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Users",
        required: true
    },click: {
        type: Number,
        default: 0
    },
    expiresAt: {
        type: Date,
        default: null
    }
},{timestamps: true})

const Url = mongoose.model("Url",urlSchema);

module.exports = Url;