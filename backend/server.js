import express from "express";
import { connectDB } from "./config/db.js";
import authroutes from "./routes/auth.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import cookieParser from "cookie-parser";
import "dotenv/config"
const PORT = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authroutes);
app.use(errorMiddleware);
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("server is running on port: ", PORT);
  });
});
