const JWT = require("jsonwebtoken")

const secret = "abdu;3921"

function createJWT(user){
    const payload = {
        _id: user._id,
        fullName:user.fullName,
        email : user.email,
        role : user.role 
    }

    const token = JWT.sign(payload, secret, {
        expiresIn: "7d"
    });
    return token
}

function verifyToken(token){
    const payload = JWT.verify(token,secret)
    return payload
}

module.exports = {
    createJWT,
    verifyToken
}