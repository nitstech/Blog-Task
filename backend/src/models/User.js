const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,

    role: {
        type: String,
        enum: ["writer", "reader", "admin"],
        default: "reader"
    }

    
});

module.exports= mongoose.model("User", userSchema);