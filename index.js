const express = require("express")
const cookieParser = require("cookie-parser")
const mongoose = require("mongoose")
const userRouter = require("./routes/user")
const {checkForUserAuthentication} = require("./middleware/authentication")
const adminRouter = require("./routes/admin")
const path = require("path")

const app = express()
const PORT = 8000

mongoose
  .connect("mongodb://127.0.0.1:27017/complainManagment")
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

app.use(express.urlencoded({ extended: false }));
app.use(express.json())
app.use(cookieParser())
app.use(checkForUserAuthentication("token"))

app.use("/user",userRouter)
app.use("/admin",adminRouter)

app.listen(PORT,()=>{
    console.log(`Server started at Port-${PORT}`)
})