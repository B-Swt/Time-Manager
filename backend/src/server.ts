import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/", function (req, res) {
  return res.send("server is live !");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`[SUCCESS] BACKEND IS RUNNING`));
