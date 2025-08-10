import express from "express";
import { posts, users } from "../../data/mockdata.js";

const router = express.Router();

// Dummy login
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  // Send back dummy token and user info
  res.json({ token: "dummytoken123", user: { id: user.id, username: user.username, avatar: user.avatar } });
});

export default router;
