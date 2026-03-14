// mongoose library ko import kar rahe hain
const mongoose = require("mongoose");

// Schema define kar rahe hain
// Schema basically batata hai ki database me data ka structure kaisa hoga
const userSchema = new mongoose.Schema({
    username: String,
    email: {type:String,unique:true},
    
    password: String
})

// Model create kar rahe hain
// "user" → collection ka naam hoga MongoDB me
// userSchema → ka structure follow karega
const userModel = mongoose.model("user" , userSchema)

module.exports = userModel;