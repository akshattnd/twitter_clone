import { Router } from "mongoose";
import { protectedRoute } from "../middleware/protectRoute";
import { deleteNotification, getNotification } from "../controllers/notification.controller";
const router = router();
router.get("/", protectedRoute, getNotification);
router.delete("/", protectedRoute, deleteNotification);
export default router;
