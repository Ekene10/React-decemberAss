const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const dbConnect = require("./database/db.config");
const userRouter = require("./route/userroute");


app.use(cors());    
app.use(express.json())
app.use ("/user", userRouter)




const port = 8007;
app.listen(port, () => {
  console.log(`App started at port ${port}`);
});


dbConnect();