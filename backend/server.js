import express from "express";
import { connectDB } from "./config/db.js";
import authroutes from "./routes/auth.routes.js";
import notificationroutes from "./routes/notification.routes.js";
import userRoutes from "./routes/user.routes.js";
import errorMiddleware from "./middleware/error.middleware.js";
import postRoutes from "./routes/post.routes.js";
import cookieParser from "cookie-parser";
import "dotenv/config";
const PORT = process.env.PORT;
const app = express();
app.use(cookieParser());
app.use(express.json());
app.use("/api/auth", authroutes);
app.use("/api/notifications", notificationroutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use(errorMiddleware);
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("server is running on port: ", PORT);
  });
});
