import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  followUnFollowUser,
  getUserProfile,
  updateCoverImage,
  updateProfileImage,
  updateUser,
} from "../controllers/user.controller.js";
import upload from "../middleware/multer.middleware.js";
const router = Router();
router.get("/profile/:username", protectedRoute, getUserProfile);
router.get("/follow/:id", protectedRoute, followUnFollowUser);
router.post(
  "/update-profile-image",
  protectedRoute,
  upload.single("image"),
  updateProfileImage,
);
router.post(
  "/update-cover-image",
  protectedRoute,
  upload.single("image"),
  updateCoverImage,
);
router.put("/update",protectedRoute,updateUser);
export default router;
