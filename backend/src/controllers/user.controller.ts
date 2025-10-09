import { Request, Response } from "express";
import { User } from "../models/user.model";
import { UserService } from "../services/user.service";

// La partie qui va appeler les fonctions en transmettant les données - Controleur

export const createNewUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const data = req.body;
    const user = await UserService.createUser(data);
    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllUsers = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const users = await UserService.getAll();
    res.status(200).json(users);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.params.id;
    const user = await UserService.getUser(userId);
    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateUserById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.params.id;
    const data = req.body;
    const user = await UserService.updateUser(userId, data);
    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteUserById = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.params.id;
    const user = await UserService.deleteUser(userId);
    res.status(200).json(user);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const verifyUserPassword = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: "Email et mot de passe requis",
      });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        error: "Utilisateur non trouvé",
      });
    }

    const isPasswordValid = await UserService.verifyPassword(
      password,
      user.password
    );

    if (isPasswordValid) {
      res.status(200).json({
        message: "Mot de passe correct",
        valid: true,
      });
    } else {
      res.status(401).json({
        message: "Mot de passe incorrect",
        valid: false,
      });
    }
  } catch (error) {
    res.status(500).json({
      error: "Erreur lors de la vérification.",
      details: error,
    });
  }
};
