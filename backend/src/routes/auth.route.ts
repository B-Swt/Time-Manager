import { Router } from "express";
import { signin, signup } from "../controllers/auth.controller";
import { getCurrentUser } from "../controllers/me.controller";
import { requireSignin } from "../common/user";

const router = Router();

router.post("/signin", signin);
router.post("/signup", signup);
router.get("/me", requireSignin, getCurrentUser);

export default router;
