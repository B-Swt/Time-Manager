import express, { Request, Response } from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json());
const uri = process.env.MONGODB_URI;

if (uri) {
  console.log("URI FOUND => ", uri);
  mongoose
    .connect(uri)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("MongoDB connection error:", err));
} else {
  console.log("URI NOT FOUND");
}

app.get("/api/check", function (req, res) {
  return res.send("API is working !");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`[SUCCESS] BACKEND IS RUNNING ON PORT ${PORT}`)
);
