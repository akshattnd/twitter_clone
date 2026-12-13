import express from "express";
import { connectDB } from "./config/db.js";
const app = express();
const PORT = process.env.PORT;
import authroutes from "./routes/auth.routes.js"
import errorMiddleware from "./middleware/error.middleware";
app.use(express.json());
app.use("/api/auth",authroutes)
app.use(errorMiddleware)
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("server is running on port: ", PORT);
  });
});
