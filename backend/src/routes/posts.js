import express from "express";
import { posts, users } from "../../data/mockdata.js";

const router = express.Router();

// Send all posts with user info
router.get("/", (req, res) => {
  const enrichedPosts = posts.map(post => {
    const user = users.find(u => u.id === post.userId);
    return { ...post, user };
  });
  res.json(enrichedPosts);
});

// Add a new post
router.post("/", (req, res) => {
  const { userId, image, caption } = req.body;
  if (!userId || !image) {
    return res.status(400).json({ error: "userId and image are required" });
  }
  const newPost = {
    id: posts.length + 1,
    userId,
    image,
    caption: caption || "",
    createdAt: new Date(),
  };
  posts.push(newPost);
  res.status(201).json(newPost);
});

export default router;