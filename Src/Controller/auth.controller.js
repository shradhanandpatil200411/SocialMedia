const user = require("../Model/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

async function registerController(req, res) {
  const { username, password } = req.body;
  const userIsAlreadyExist = await user.findOne({ username });
  if (userIsAlreadyExist) {
    return res.status(409).json({
      message: "User already exist",
    });
  }

  const User = await user.create({
    username,
    password: await bcrypt.hash(password, 10),
  });

  const token = await jwt.sign({ id: User._id }, process.env.JWT_SECRET_KEY);
  res.cookie("token", token);
  await User.save();
  res.status(401).json({
    message: "user created successfully",
    data: User,
  });
}

async function loginController(req, res) {
  try {
    const { username, password } = req.body;
    const getUser = await user.findOne({ username });
    if (!getUser) {
      return res
        .status(401)
        .json({ message: "Unauthorized user userName not found" });
    }

    const isPasswordValid = await bcrypt.compare(password, getUser.password);
    if (!isPasswordValid) {
      return res
        .status(401)
        .json({ message: "Unauthorized user password is wrong" });
    }
    const token = await jwt.sign(
      { id: getUser._id },
      process.env.JWT_SECRET_KEY
    );
    res.cookie("token", token);
    res.status(200).json({ message: "login successfully" });
  } catch (err) {
    return res.status(401).json({ message: `${err} Unauthorized user` });
  }
}

module.exports = {
  registerController,
  loginController,
};
