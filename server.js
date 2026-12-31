import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import sql from "./db.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, "public");

const app = express();

app.use(express.static(publicDir));

app.get("/", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});

app.get("/cards", async (req, res) => {
  const cards = await sql`select id, name, image from cards`;
  res.json(cards);
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
