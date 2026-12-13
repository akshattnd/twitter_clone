import jwt from "jsonwebtoken";
import User from "../models/user.model";
import { isNamedExportBindings } from "typescript";
export const protectedRoute = async (req, res, next) => {
  try {
    console.log(req.cookies)
    const token = req.cookies.jwt;
    if (!token) {
      res.status(401).json({ error: "Unathorized no token provided" });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    if (!decodedToken) {
      res.status(401).json({ error: " Unauthorized Invalid token" });
    }
    const user = await User.findById(decodedToken.userId).select("-password");
    if (!user) {
      res.status(400).json({ error: "User not found" });
    }
    req.user = user;
    next();
  } catch (error) {
    console.log("error occured in protectedRoute ", error.message);
    return res
      .status(error.statusCode || 500)
      .json({ error: error.message || "Internal Server Error" });
  }
};
