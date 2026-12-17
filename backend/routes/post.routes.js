import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  createPost,
  deletePost,
  getAllPosts,
} from "../controllers/post.controller.js";
import upload from "../middleware/multer.middleware.js";
const router = Router();
router.post("/", protectedRoute, upload.single("image"), createPost);
router.get("/", protectedRoute, getAllPosts);
router.delete("/:id", protectedRoute, deletePost);
export default router;
