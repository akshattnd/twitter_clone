import { Router } from "express";
import { signUp,me } from "../controllers/auth.controllers";
import { protectedRoute } from "../middleware/protectRoute";
const router = Router();
router.post("/login");
router.post("/signup", signUp);
router.get("/me", protectedRoute, me);
router.post("/logout");
export default router;
