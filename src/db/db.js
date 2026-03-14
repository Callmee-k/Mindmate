const mongoose = require("mongoose")




// Database connect karne ke liye async function bana rahe hain
async function connectDB() {

try{
// mongoose.connect() MongoDB se connection establish karta hai
// process.env.MONGO_URI → .env file me stored database URL
await mongoose.connect(process.env.MONGO_URI)

// Agar connection successful hua to console me message show hoga
console.log("Database connected successfully");

}catch (err) {

// Agar connection fail ho gaya to error print hoga
console.error("Database connection error:", err)
}

}



module.exports = connectDB;