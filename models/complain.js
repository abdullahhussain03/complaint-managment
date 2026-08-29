const mongoose = require("mongoose");

const complainSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref : "user",
    },
  },
  { timestamps: true },
);

const complain = mongoose.model("complain",complainSchema)

module.exports = complain