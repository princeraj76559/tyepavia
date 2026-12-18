const mongoose = require('mongoose')

const adminSchema = new mongoose.Schema({
    adminId: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        lowercase: true,
        trim: true
    },
    password : String
})

const adminModel = mongoose.model("admin",adminSchema, "admin")

module.exports = adminModel