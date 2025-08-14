const express = require("express");
const multer = require("multer");
const { createPostController } = require("../Controller/post.controller");
const authMiddleware = require("../middleware/auth.middleware");

const postRouter = express.Router();

const upload = multer({ storage: multer.memoryStorage() });

postRouter.post(
  "/",
  authMiddleware,
  upload.single("image"),
  createPostController
);

module.exports = postRouter;
