import mongoose from "mongoose";

// Ne pas toucher, connexion à la base de donnée
export const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGODB_URI ? process.env.MONGODB_URI : "mongodb+srv://epitech_user:s2RO7Uz6YvUWsXnN@timemanager.u8p7fzl.mongodb.net/?retryWrites=true&w=majority&appName=TimeManager";
    console.log("mongo uri => ", uri);
    if (uri)
      mongoose
        .connect(uri)
        .then(() => console.log("Connected to MongoDB"))
        .catch(err => console.error("MongoDB connection error:", err));
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
};
