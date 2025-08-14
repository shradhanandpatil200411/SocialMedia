const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const authRoutes = require("./Routes/authRoutes.route");
const cookiesParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use("/", cookiesParser());
app.use("/api/auth", authRoutes);

module.exports = app;
