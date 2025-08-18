const postModel = require("../Model/post.model");
const generateCaption = require("../Services/ai.services");
const uploadImageToImageKit = require("../Services/imagekit.services");
const { v4: uuid } = require("uuid");

async function createPostController(req, res) {
  const file = req.file;
  const base64img = new Buffer.from(file.buffer).toString("base64");
  const getCaption = await generateCaption(base64img);
  const uploadFile = await uploadImageToImageKit(file.buffer, `${uuid()}`);

  const postData = await postModel.create({
    imageName: uploadFile.name,
    imageUrl: uploadFile.url,
    caption: getCaption,
    userId: req.user,
  });

  res.status(201).json({
    message: "post create successfully",
    postData,
  });
}

module.exports = { createPostController };
