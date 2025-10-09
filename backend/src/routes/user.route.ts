import { Router } from "express";
import {
  getAllUsers,
  getUserById,
  updateUserById,
  createNewUser,
  deleteUserById,
} from "../controllers/user.controller";

// Chemins, endpoints pour faire appel à un controleur
const router = Router();

router.post("/", createNewUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUserById);
router.delete("/:id", deleteUserById);

export default router;
