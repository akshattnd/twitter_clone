import { Router } from "express";
import { signUp, me, logout, login } from "../controllers/auth.controller.js";
import { protectedRoute } from "../middleware/protectRoute.js";
const router = Router();
router.post("/login", login);
router.post("/signup", signUp);
router.get("/me", protectedRoute, me);
router.post("/logout", protectedRoute, logout);
export default router;
