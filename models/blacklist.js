const mongoose = require("mongoose")

const blackListSchema = new mongoose.Schema({
    token : {
        type : String,
        unique : true
    },
    expiresAt : {
        type : String,   
    }
},{timestamps : true})

const blackListToken = mongoose.model("blackList",blackListSchema)
module.exports = blackListToken