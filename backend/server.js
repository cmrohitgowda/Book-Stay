import connectDB from "./config/database.js";

import "@dotenvx/dotenvx/config"; //require("dotenv"):loads the dotenv library(npm i dotenv). .config() actually performs the loading of environment variables
import express from "express";

const app = express();

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server is running in http://localhost:${process.env.PORT}`);
});
