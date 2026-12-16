import {Router} from "mongoose";
const router = Router();
router.get("/profile/:username",getUserProfile)