import { Router } from "express";
import { newClock } from "../controllers/clock.controller";
const router = Router();

router.post("/", newClock);

export default router;
