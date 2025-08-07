const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB connections successful!");
  } catch (err) {
    console.log("Error connecting to the database:", err);
    process.exit(1);
  }
};

module.exports = connectDB;
