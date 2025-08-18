var ImageKit = require("imagekit");

var imagekit = new ImageKit({
  publicKey: process.env.IMAGE_KIT_PUBLIC_KEY,
  privateKey: process.env.IMAGE_KIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGE_URL_ENDPOINT,
});

async function uploadImageToImageKit(file, fileName) {
  const result = await imagekit.upload({
    file: file,
    fileName: fileName,
    folder: "img-kit",
  });
  return result;
}

module.exports = uploadImageToImageKit;
