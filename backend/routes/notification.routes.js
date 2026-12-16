import { Router } from "mongoose";
import { protectedRoute } from "../middleware/protectRoute";
const router = router();
router.get("/", protectedRoute, getNotification);
router.delete("/", protectedRoute, deleteNotification);
export default router;
