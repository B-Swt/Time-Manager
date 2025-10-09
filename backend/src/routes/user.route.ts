import { Router } from "express";
import {
  createNewUser,
  deleteUserById,
  getAllUsers,
  getUserById,
  updateUserById,
  verifyUserPassword,
} from "../controllers/user.controller";

// Chemins, endpoints pour faire appel à un controleur
const router = Router();

router.post("/", createNewUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUserById);
router.delete("/:id", deleteUserById);
router.post("/verify-password", verifyUserPassword);

export default router;
