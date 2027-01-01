import { Router } from "express";
import { protectedRoute } from "../middleware/protectRoute.js";
import {
  deleteNotification,
  deleteSingalNotification,
  getNotification,
} from "../controllers/notification.controller.js";
const router = Router();
router.get("/", protectedRoute, getNotification);
router.delete("/", protectedRoute, deleteNotification);
router.delete("/:id",protectedRoute,deleteSingalNotification);
export default router;
