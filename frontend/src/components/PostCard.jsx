import React, { useState } from "react";

export default function PostCard({ post, onLike, onComment, currentUser }){
  const [text, setText] = useState("");

  const liked = currentUser && post.likes.some(l => l === currentUser._id || l === currentUser._id?.toString());

  return (
    <article className="bg-white border rounded shadow">
      <header className="flex items-center p-3">
        <img src={post.user.profilePic || "https://i.pravatar.cc/40"} alt="" className="w-10 h-10 rounded-full mr-3"/>
        <strong>{post.user.username}</strong>
      </header>

      <img src={post.image} alt="post" className="w-full object-cover max-h-[500px]"/>

      <div className="p-3">
        <div className="flex items-center gap-4 mb-2">
          <button onClick={() => onLike(post._id)} className="focus:outline-none">
            {liked ? <span className="text-red-500">♥</span> : <span>♡</span>}
          </button>
          <span>{post.likes.length} likes</span>
        </div>

        <p className="mb-2"><strong>{post.user.username}</strong> {post.caption}</p>

        <div className="mb-2">
          {post.comments.map(c => (
            <p key={c._id || c.id} className="text-sm"><strong>{c.user?.username || "user"}</strong> {c.text}</p>
          ))}
        </div>

        {currentUser ? (
          <div className="flex gap-2">
            <input value={text} onChange={e=>setText(e.target.value)} placeholder="Add a comment..." className="flex-grow border p-2 rounded"/>
            <button onClick={() => { if(text.trim()){ onComment(post._id, text); setText(""); }}} className="text-blue-600 font-semibold">Post</button>
          </div>
        ) : <div className="text-gray-500">Login to comment</div>}
      </div>
    </article>
  );
}
