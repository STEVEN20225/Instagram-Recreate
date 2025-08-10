import React, { useEffect, useState } from "react";
import { fetchPosts, createPost, likePost, commentPost } from "../services/api";
import PostCard from "./PostCard";
import PostForm from "./PostForm";

export default function Feed({ currentUser }){
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchPosts();
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (formData) => {
    await createPost(formData);
    load();
  };

  const onLike = async (postId) => {
    await likePost(postId);
    load();
  };

  const onComment = async (postId, text) => {
    await commentPost(postId, text);
    load();
  };

  return (
    <div className="space-y-6">
      {currentUser ? <PostForm onCreate={onCreate} /> : (
        <div className="p-4 bg-yellow-50 border rounded">Login to create posts and interact.</div>
      )}

      {loading && <div className="text-center text-gray-500">Loading...</div>}
      {posts.map(p => (
        <PostCard key={p._id} post={p} onLike={onLike} onComment={onComment} currentUser={currentUser}/>
      ))}
    </div>
  );
}
