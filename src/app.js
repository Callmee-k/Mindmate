const express = require("express")
// express framework ko import kar rahe hain server banane ke liye

const cookieParser = require("cookie-parser")
// cookie-parser middleware cookies ko read karne ke liye use hota hai
// ye req.cookies object me cookies store karta hai

const authRoutes = require("./routes/auth.routes")
// auth related routes import kar rahe hain (register, login etc)

const postRoutes = require("./routes/post.routes")
// post related routes import kar rahe hain (create post, get post etc)

    
const app = express()
// express app create kar rahe hain (ye main server object hota hai)

app.use(express.json());
// middleware jo incoming request body ke JSON data ko read karta hai

app.use(cookieParser())
// middleware jo request me aayi cookies ko parse karta hai
// uske baad hum req.cookies use kar sakte hain

app.use("/api/auth", authRoutes )
// /api/auth prefix ke saath authRoutes use ho rahe hain
// example route:
// /api/auth/register
// /api/auth/login

app.use("/api/posts" , postRoutes)
// /api/posts prefix ke saath postRoutes use ho rahe hain
// example:
// /api/posts/create

module.exports = app
// app ko export kar rahe hain taaki server.js me use karke server start kar sake