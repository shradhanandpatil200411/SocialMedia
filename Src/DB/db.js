const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_DB_URL)
    .then(() => {
      console.log("DB connection successful");
    })
    .catch((error) => {
      console.log(error);
    });
};

module.exports = connectDB;
