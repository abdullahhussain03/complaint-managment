const express = require("express");
const { restrictToLoginOnly } = require("../middleware/authentication");
const { checkForUser } = require("../middleware/authorization");
const complainData = require("../models/complain");
const USER = require("../models/user");
const JWT = require("jsonwebtoken");
const blacklistModel = require("../models/blacklist");

const router = express.Router();

router.get("/signup", (req, res) => {
  return res.render("signup");
});

router.get("/login", (req, res) => {
  return res.render("login");
});

router.get("/home", restrictToLoginOnly, checkForUser, async (req, res) => {
  const userData = await complainData.find({
    createdBy: req.user._id,
  });

  return res.render("home", {
    complains: userData,
  });
});

router.post("/signup", async (req, res) => {
  const user = req.body;

  await USER.create({
    fullName: user.fullName,
    email: user.email,
    password: user.password,
  });

  return res.render("login");
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const token = await USER.matchPasswordAndCreateToke({email,password,});
    res.cookie("token", token);
    const user = JWT.decode(token);
    if (user.role === "Admin") {
      return res.redirect("/admin");
    }
    return res.redirect("/user/home");
  } catch (err) {
    return res.render("login", {
      error: err.message,
    });
  }
});

router.get("/logout", async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.redirect("/user/login");
  }

  const decodedToken = JWT.decode(token);

  await blacklistModel.create({
    token: token,
    expiredAt: new Date(decodedToken.exp * 1000),
  });

  res.clearCookie("token");

  res.redirect("/user/login");
});

router.post("/home", async (req, res) => {
  const data = req.body;

  await complainData.create({
    title: data.title,
    description: data.description,
    category: data.category,
    createdBy: req.user._id,
  });

  return res.redirect("/user/home");
});

module.exports = router;
