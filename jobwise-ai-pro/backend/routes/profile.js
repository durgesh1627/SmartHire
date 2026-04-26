import express from "express";
import User from "../models/User.js";
import * as authModule from "../middleware/auth.js";
const auth = authModule.default;

const router = express.Router();

router.put("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    if (!user) return res.status(404).json({ msg: "User not found" });

    user.name = req.body.name || user.name;
    user.skills = req.body.skills || user.skills;

    await user.save();

    res.json(user);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

export default router;