import { Router } from "express";
import { signUp } from "../controllers/auth.controllers";
const router = Router();
router.post("/login");
router.post("/signup", signUp);
router.post("/logout");
export default router;
