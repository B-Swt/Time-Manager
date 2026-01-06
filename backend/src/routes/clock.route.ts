import { Router } from "express";
import { getClocks, newClock } from "../controllers/clock.controller";
const router = Router();

router.post("/", newClock);
router.get("/", getClocks);

export default router;
