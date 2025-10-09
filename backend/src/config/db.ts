import mongoose from "mongoose";

// Ne pas toucher, connexion à la base de donnée
export const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGODB_URI;
    console.log("mongo uri => ", uri);
    if (uri)
      mongoose
        .connect(uri)
        .then(() => console.log("Connected to MongoDB"))
        .catch(err => console.error("MongoDB connection error:", err));
    console.log("MongoDB connected");
  } catch (error) {
    console.error("Database connection error:", error);
    process.exit(1);
  }
};
