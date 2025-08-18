const mongoose = require("mongoose");
const user = require("./user.model");

const postSchema = new mongoose.Schema({
  imageName: String,
  imageUrl: String,
  caption: String,
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: user,
  },
});

module.exports = mongoose.model("post", postSchema);
