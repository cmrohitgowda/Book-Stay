import connectDB from "./config/database.js";
import app from "./app.js";
import "@dotenvx/dotenvx/config"; //@dotenvx/dotenvx:loads the @dotenvx/dotenvx library. '/config()' actually performs the loading of environment variables

connectDB();

app.listen(process.env.PORT, () => {
  console.log(`Server is running in http://localhost:${process.env.PORT}`);
});
