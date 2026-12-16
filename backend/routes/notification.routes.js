import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  deleteNotification,
  getNotification,
} from "../controllers/notification.controller.js";
const router = Router();
router.get("/", protectedRoute, getNotification);
router.delete("/", protectedRoute, deleteNotification);
export default router;
