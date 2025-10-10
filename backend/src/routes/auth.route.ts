import { Router } from "express";
import { signin } from "../controllers/auth.controller";
const router = Router();

router.post("/", signin);

export default router;
