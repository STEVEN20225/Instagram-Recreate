import React, { useState } from "react";
import { register, login } from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Auth({ onAuth }){
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const doRegister = async () => {
    try {
      await register({ username: form.username, email: form.email, password: form.password });
      alert("Registered. Now login.");
      setMode("login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  const doLogin = async () => {
    try {
      const res = await login({ email: form.email, password: form.password });
      const { token, user } = res.data;
      localStorage.setItem("token", token);
      onAuth(user);
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">{mode === "login" ? "Login" : "Register"}</h2>

      {mode === "register" && (
        <input name="username" value={form.username} onChange={handle} placeholder="Username" className="w-full p-2 border rounded mb-3"/>
      )}
      <input name="email" value={form.email} onChange={handle} placeholder="Email" className="w-full p-2 border rounded mb-3"/>
      <input name="password" value={form.password} onChange={handle} placeholder="Password" type="password" className="w-full p-2 border rounded mb-3"/>

      {mode === "login" ? (
        <button onClick={doLogin} className="w-full bg-blue-600 text-white py-2 rounded">Login</button>
      ) : (
        <button onClick={doRegister} className="w-full bg-green-600 text-white py-2 rounded">Register</button>
      )}

      <p className="mt-3 text-center">
        <button onClick={() => setMode(mode === "login" ? "register" : "login")} className="text-blue-600">
          {mode === "login" ? "Create an account" : "Have an account? Login"}
        </button>
      </p>
    </div>
  );
}
