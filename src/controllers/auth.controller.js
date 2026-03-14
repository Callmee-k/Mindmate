const userModel =  require("../models/user.model")
// userModel import kar rahe hain jo MongoDB ka model hai
// isse hum database me user create, find etc kar sakte hain

const jwt = require("jsonwebtoken")
// jsonwebtoken library import kar rahe hain JWT token generate aur verify karne ke liye


async function registerUser(req, res) {
// registerUser ek async controller function hai
// ye user registration logic handle karega

    const { username, email, password } = req.body
    // request body se username, email aur password destructure kar rahe hain

    const isUserAlreadyExists = await userModel.findOne({
        email
    })
    // database me check kar rahe hain kya same email wala user already exist karta hai

    if(isUserAlreadyExists){
         return res.status(409).json({
            message:"user already existt"
         })
    }
    // agar user already exist karta hai to 409 status code bhej rahe hain
    // 409 → conflict (duplicate data)

    const user = await userModel.create({
        username, email, password 
    })
    // agar user exist nahi karta to database me new user create kar rahe hain

     const token = jwt.sign({
        id: user._id} ,process.env.JWT_SECRET)
    // JWT token generate kar rahe hain
    // token me user ka id store kar rahe hain
    // JWT_SECRET ek secret key hai jo .env file me stored hoti hai

    res.cookie("token" , token)
    // generated JWT token ko cookie me store kar rahe hain
    // ye cookie browser automatically store karega

res.status(201).json({
    message: "user registered successfully",
    user
})
// client ko success response bhej rahe hain
// 201 → resource successfully create hua

}

module.exports = { registerUser }
// registerUser function export kar rahe hain taaki routes file me use ho sake