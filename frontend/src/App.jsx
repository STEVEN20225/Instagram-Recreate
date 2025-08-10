import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Auth from "./components/Auth";
import Feed from "./components/Feed";
import Profile from "./components/Profile";
import { getMe } from "./services/api";

export default function App(){
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function load() {
      const me = await getMe();
      if (me?.data) setUser(me.data);
    }
    load();
  }, []);

  const onLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/");
  };

  return (
    <div className="max-w-4xl mx-auto">
      <header className="flex items-center justify-between p-4 bg-white shadow">
        <Link to="/" className="text-2xl font-bold">InstaMVP</Link>
        <nav className="flex items-center gap-4">
          {user ? (
            <>
              <Link to={`/profile/${user.username}`} className="font-medium">{user.username}</Link>
              <button onClick={onLogout} className="text-red-600">Logout</button>
            </>
          ) : (
            <Link to="/auth" className="text-blue-600">Login / Register</Link>
          )}
        </nav>
      </header>

      <main className="p-4">
        <Routes>
          <Route path="/" element={<Feed currentUser={user} />} />
          <Route path="/auth" element={<Auth onAuth={u => setUser(u)} />} />
          <Route path="/profile/:username" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}
