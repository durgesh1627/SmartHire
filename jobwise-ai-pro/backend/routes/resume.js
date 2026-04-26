import express from "express";
import multer from "multer";
import fs from "fs";
import { createRequire } from "module";
import auth from "../middleware/auth.js";
import User from "../models/User.js";

// ✅ Fix for pdf-parse (CommonJS)
const require = createRequire(import.meta.url);
const pdf = require("pdf-parse");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", auth, upload.single("resume"), async (req, res) => {
  try {
    // ❗ check file exists
    if (!req.file) {
      return res.status(400).json({ msg: "No file uploaded" });
    }

    const buffer = fs.readFileSync(req.file.path);
    const data = await pdf(buffer);

    const text = data.text.toLowerCase();

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    // ✅ safe if skills empty
    const userSkills = user.skills || [];

    const matched = userSkills.filter(skill =>
      text.includes(skill.toLowerCase())
    );

    const score =
      (matched.length / (userSkills.length || 1)) * 100;

    res.json({
      matchedSkills: matched,
      score: Math.round(score)
    });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;