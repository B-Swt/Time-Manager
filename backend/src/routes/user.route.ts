import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  updateUserById,
} from "../controllers/user.controller";

const router = Router();

router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUserById);

export default router;
