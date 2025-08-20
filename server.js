import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Data persistence
const DATA_FILE = path.join(__dirname, "data.json");
let skills = [];
if (fs.existsSync(DATA_FILE)) {
  try {
    skills = JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch (e) {
    console.error("Failed to parse data.json; starting with empty data.", e);
    skills = [];
  }
}

const saveData = () => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(skills, null, 2));
};

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok", endpoints: ["/skills", "/skills/offered", "/skills/wanted", "/skills/search?q="] });
});

// Get all skills
app.get("/skills", (req, res) => {
  res.json(skills);
});

// Get offered
app.get("/skills/offered", (req, res) => {
  res.json(skills.filter(s => (s.type || "").toLowerCase() === "offer"));
});

// Get wanted
app.get("/skills/wanted", (req, res) => {
  res.json(skills.filter(s => (s.type || "").toLowerCase() === "want"));
});

// Search by skill name (case-insensitive)
app.get("/skills/search", (req, res) => {
  const q = (req.query.q || "").toLowerCase();
  const filtered = skills.filter(s => (s.name || "").toLowerCase().includes(q));
  res.json(filtered);
});

// Add a new skill
app.post("/skills", (req, res) => {
  const { name, type, user } = req.body || {};
  if (!name || !type || !user) {
    return res.status(400).json({ error: "name, type ('Offer'|'Want'), and user are required" });
  }
  const id = skills.length ? Math.max(...skills.map(s => s.id || 0)) + 1 : 1;
  const item = { id, name, type, user };
  skills.push(item);
  saveData();
  res.status(201).json(item);
});

// Delete by id (optional helper)
app.delete("/skills/:id", (req, res) => {
  const id = Number(req.params.id);
  const idx = skills.findIndex(s => s.id === id);
  if (idx === -1) return res.status(404).json({ error: "Not found" });
  const removed = skills.splice(idx, 1)[0];
  saveData();
  res.json(removed);
});

app.listen(PORT, () => {
  console.log(`✅ SkillSwap backend running at http://localhost:${PORT}`);
});
