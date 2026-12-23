const mongoose = require("mongoose");
const uri = process.env.MONGO_URI;

const dbConnect = async () => {
  try {
   const connection = await mongoose.connect(uri);
   if (connection) {
   console.log("Database connected successfully");
   }
  } catch (error) {
    console.log(error);
  }
}

module.exports = dbConnect;