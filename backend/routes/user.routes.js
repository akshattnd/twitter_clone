import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  followUnFollowUser,
  getUserProfile,
  updateProfileImage,
} from "../controllers/user.controller.js";
import upload from "../middleware/multer.middleware.js";
const router = Router();
router.get("/profile/:username", protectedRoute, getUserProfile);
router.get("/follow/:id", protectedRoute, followUnFollowUser);
router.post("/update-profile", protectedRoute, upload.single("image"),updateProfileImage);
export default router;
