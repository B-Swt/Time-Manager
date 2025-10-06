import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`[SUCCESS] Server running on port ${PORT} !`)
);
