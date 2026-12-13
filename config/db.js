const mongoose = require("mongoose");

const connectDB = async (req,res) => {
    try{
        await mongoose.connect(process.env.MONGO_URL);

        console.log("MongoDB connected successfully");
    }catch(error){
        console.log("Couldn't connect to the MongoDB!");
        console.log("Error name:", error.name);
        console.log("Error message:", error.message);
        process.exit(1)
    }
}

module.exports = connectDB;