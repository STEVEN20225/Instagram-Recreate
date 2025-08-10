import express from "express";
import postsRouter from "./src/routes/posts.js";

const app = express();
app.use(express.json());

app.use("/posts", postsRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
