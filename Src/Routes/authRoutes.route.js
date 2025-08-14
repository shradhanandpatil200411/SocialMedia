const express = require("express");
const {
  registerController,
  loginController,
} = require("../Controller/auth.controller");

const authRouter = express.Router();

authRouter.post("/register", registerController);
authRouter.post("/login", loginController);

module.exports = authRouter;
