import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/api/", function (req, res) {
  return res.send("API is working !");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`[SUCCESS] BACKEND IS RUNNING ON PORT ${PORT}`)
);
