const express = require("express");
// express framework import kar rahe hain server me routes banane ke liye

const router = express.Router();
// Router object create kar rahe hain
// Router ek mini express app jaisa hota hai jisme hum routes define karte hain

const authController = require("../controllers/auth.controller")
// auth.controller file import kar rahe hain jisme authentication logic likha hai
// jaise register user, login user etc


router.post("/register", authController.registerUser )
// POST request /register route pe aayegi to registerUser function run hoga
// example endpoint:
// /api/auth/register


router.get("/test" , (req,res) => {
// GET request ke liye test route bana rahe hain

    console.log("COokies: " , req.cookies)
    // terminal me request ke saath aayi cookies print karega
    // req.cookies cookie-parser middleware ki wajah se available hota hai

    res.json({
        message: "Test Route",
        cookies: req.cookies
    })
    // client ko JSON response bhej rahe hain
    // isme message aur cookies dono return ho rahe hain
})

module.exports = router;
// router ko export kar rahe hain taaki app.js me import karke use kar sake