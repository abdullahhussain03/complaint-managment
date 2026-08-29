const express = require("express")
const complains = require("../models/complain")

const router = express.Router()

router.get("/",async(req,res)=>{
    const allComplains = await complains.find({})

    res.render("admin",{
        complain : allComplains
    })
})

module.exports = router