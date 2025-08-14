const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const authRoutes = require("./Routes/authRoutes.route");
const postRoutes = require("./Routes/postRoutes.route");
const cookiesParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use("/", cookiesParser());
app.use("/api/auth", authRoutes);
app.use("/api/post", postRoutes);

module.exports = app;
