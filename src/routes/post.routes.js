const express = require("express")
// express framework import kar rahe hain routes banane ke liye

const router = express.Router()
// Router object create kar rahe hain
// Router ek mini express app jaisa hota hai jisme specific routes define karte hain

const userModel = require("../models/user.model")
// userModel import kar rahe hain jo MongoDB ka model hai
// isse hum database me user ko find kar sakte hain

const jwt = require("jsonwebtoken")
// jsonwebtoken library import kar rahe hain JWT token verify karne ke liye


router.post("/create",   async (req, res) =>{
// /create route bana rahe hain jahan post create ho sakta hai
// ye route protected hai (JWT authentication required)

    const token = req.cookies.token;
    // request cookies me se token read kar rahe hain
    // ye token register/login ke time cookie me store hua tha

    if(!token){
        return res.status(403).json({
            message: "Unauthorised"
        })
    }
    // agar token exist nahi karta to request reject kar rahe hain
    // 403 → user authenticated nahi hai


    try{

     const decoded = jwt.verify(token, process.env.JWT_SECRET)
     // token verify kar rahe hain secret key se
     // agar token valid hoga to decoded object milega

     const user =  await userModel.findOne({
        _id: decoded.id
     })
     // decoded token me jo user id stored hai
     // us id se database me user search kar rahe hain

     console.log(user)
     // terminal me user object print kar rahe hain
     // debugging ke liye useful


    } catch (err) {

return res.status(401).json({
message: "Token is invalid"
})
// agar token invalid hai ya expire ho gaya hai
// to 401 error bhej rahe hain

}

})

module.exports = router
// router export kar rahe hain taaki app.js me use ho sake