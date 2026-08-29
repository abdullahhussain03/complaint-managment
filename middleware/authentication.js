const express = require("express");
const blacklist = require("../models/blacklist");
const {verifyToken} = require("../services/authentication")

function checkForUserAuthentication(cookieName) {
  return async (req, res, next) => {

    const tokenValue = req.cookies[cookieName];

    if (!tokenValue) {
      req.user = null;
      return next();
    }

    const blackListToken = await blacklist.findOne({
      token: tokenValue,
    });

    if (blackListToken) {
      req.user = null;
      res.clearCookie(cookieName);
      return next();
    }

    try {
      const payload = verifyToken(tokenValue);

      req.user = payload;

      return next();

    } catch (err) {
      req.user = null;
      return next();
    }
  };
}

function restrictToLoginOnly(req,res,next){
    if(!req.user){
        return res.redirect("/user/login");
    }

    return next()
}

module.exports = {
    checkForUserAuthentication,
    restrictToLoginOnly
}