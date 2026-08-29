const mongoose = require("mongoose");
const { createHmac, randomBytes } = require("crypto");
const { createJWT } = require("../services/authentication");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },
    salt: {
      type: String,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

userSchema.pre("save", function (next) {
  const user = this;

  if (!user.isModified("password")) {
    return;
  }

  const salt = randomBytes(16).toString();
  const hashedPassword = createHmac("sha256", salt)
    .update(user.password)
    .digest("hex");

  this.salt = salt;
  this.password = hashedPassword;
  next;
});

userSchema.static(
  "matchPasswordAndCreateToke",
  async function ({ email, password }) {
    const user = await this.findOne({ email });

    if (!user) {
      throw new Error("User not found");
    }

    const salt = user.salt;
    const hashedPassword = user.password;

    const providedPassword = createHmac("sha256", salt)
      .update(password)
      .digest("hex");

    if (hashedPassword !== providedPassword) {
      throw new Error("Incorrect Password");
    }

    const token = createJWT(user);
    return token;
  },
);

const user = mongoose.model("user", userSchema);
module.exports = user;
