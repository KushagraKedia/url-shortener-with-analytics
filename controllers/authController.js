const authService  = require("../services/authServices");

const registerController = async (req,res) => {
    try{
        const { name, email, password } = req.body;
        const user = await authService.registerUser(name, email, password);
        return res.status(200).json({
            success: true,
            message: "User registered successfully",
            user: user
        })

    }catch(error){
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const loginController = async (req,res) => {
    try{
        const {email,password} = req.body;
        const user = await authService.loginUser(email,password);
        return res.status(200).json({
            success: true,
            message: "User Logged in successfully",
            token: user.token
        })
    }catch(error){
        return res.status(500).json({
            success: true,
            message: error.message
        })
    }
}

module.exports = { registerController, loginController};