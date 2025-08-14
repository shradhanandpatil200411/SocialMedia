const jwt = require("jsonwebtoken");
const userModel = require("../Model/user.model");

async function authMiddleware(req, res, next) {
  try {
    const token = req.cookies.token;
    if (!token) {
      return res
        .status(401)
        .json({ message: "please login again token expires" });
    }
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET_KEY);
    const user = await userModel.findOne({ id: tokenDecode._id });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "unauthorize user" });
  }
}

module.exports = authMiddleware;
