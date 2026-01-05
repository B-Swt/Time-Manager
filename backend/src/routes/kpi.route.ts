import { Router } from "express";
import { getKPIs } from "../controllers/kpi.controller";
import { requireSignin } from "../common/user";

const router = Router();

router.get("/", requireSignin, getKPIs);

export default router;
