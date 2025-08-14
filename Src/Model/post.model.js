const mongoose = require("mongoose");
const user = require("./user.model");

const postSchema = new mongoose.Schema({
  image: String,
  caption: String,
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: user,
  },
});
