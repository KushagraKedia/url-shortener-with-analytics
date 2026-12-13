const User = require("../models/Users");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registerUser = async (name,email,password) => {
    if(!name || !email || !password){
        throw new Error("Please enter all requested field");
    }
    const existingUser = await User.findOne({email});
    if(existingUser){
        throw new Error("User Already exists from this email!");
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
        name: name,
        email: email,
        password: hashedPassword
    })

    return user;
}

const loginUser = async (email,password) => {
    if(!email || !password){
        throw new Error("Please enter all the required fields!");
    }
    const user = await User.findOne({ email });
    if(!user){
        throw new Error("Invalid Credientials!");
    }
    const isPasswordCorrect = bcrypt.compare(password , user.password);
    if(!isPasswordCorrect){
        throw new Error("Please enter the valid password!");
    }
    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"});
    return {user,token}
}

module.exports = { registerUser, loginUser };