import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserByUsername, fetchPosts, followUser } from "../services/api";

export default function Profile(){
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function load(){
      try {
        const res = await getUserByUsername(username);
        setUser(res.data);
        const all = await fetchPosts();
        setPosts(all.data.filter(p => p.user.username === username));
      } catch (err) {
        console.error(err);
      }
    }
    load();
  }, [username]);

  const onFollow = async () => {
    try {
      await followUser(user._id);
      const updated = await getUserByUsername(username);
      setUser(updated.data);
    } catch (err) {
      alert("Follow failed");
    }
  };

  if (!user) return <div className="p-4">Loading user...</div>;
  return (
    <div>
      <header className="flex items-center gap-4 mb-4">
        <img src={user.profilePic} alt="" className="w-20 h-20 rounded-full"/>
        <div>
          <h2 className="text-xl font-semibold">{user.username}</h2>
          <p className="text-sm text-gray-600">{user.bio}</p>
          <div className="mt-2">
            <button onClick={onFollow} className="bg-blue-600 text-white px-3 py-1 rounded">Follow/Unfollow</button>
          </div>
        </div>
      </header>

      <section className="grid grid-cols-3 gap-2">
        {posts.map(p => <img key={p._id} src={p.image} className="w-full h-32 object-cover" alt="post" />)}
      </section>
    </div>
  );
}
