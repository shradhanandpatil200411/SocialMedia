const generateCaption = require("../Services/ai.services");

async function createPostController(req, res) {
  const file = req.file;
  const base64img = new Buffer.from(file.buffer).toString("base64");
  const getCaption = await generateCaption(base64img);
  res.status(200).json({
    captionText: getCaption,
  });
}

module.exports = { createPostController };
