import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  createPost,
  deletePost,
  getAllPosts,
  getLikeposts,
  likeUnLikePost,
   getUserPosts
} from "../controllers/post.controller.js";
import upload from "../middleware/multer.middleware.js";
const router = Router();
router.post("/", protectedRoute, upload.single("image"), createPost);
router.get("/", protectedRoute, getAllPosts);
router.delete("/:id", protectedRoute, deletePost);
router.get("/likes/:id", protectedRoute, getLikeposts);// user liked post
router.post("/like/:id",protectedRoute,likeUnLikePost)
router.get("/user/:username", protectedRoute, getUserPosts);
export default router;
