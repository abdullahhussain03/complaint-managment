function checkForAdmin(req,res,next){
    if(!req.user){
        return res.render("login")
    }

    if(req.user.role !== "Admin"){
        return res.send("Access denied")
    }
    return next();
}

function checkForUser(req,res,next){
    if(!req.user){
        return res.render("login")
    }

    if(req.user.role !== "User"){
        return res.send("Access denied")
    }
    return next();
}

module.exports = {
    checkForAdmin,
    checkForUser
}