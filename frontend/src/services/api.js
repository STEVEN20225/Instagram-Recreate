import axios from "axios";
const API_BASE = process.env.REACT_APP_API_BASE || "http://localhost:5000/api";

function authHeaders(){
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// Auth
export const register = (data) => axios.post(`${API_BASE}/users/register`, data);
export const login = (data) => axios.post(`${API_BASE}/users/login`, data);
export const getMe = () => axios.get(`${API_BASE}/users/me`, { headers: authHeaders() }).catch(()=>null);

// Posts
export const fetchPosts = () => axios.get(`${API_BASE}/posts`);
export const createPost = (formData) => axios.post(`${API_BASE}/posts`, formData, { headers: { ...authHeaders(), "Content-Type": "multipart/form-data" } });
export const likePost = (postId) => axios.post(`${API_BASE}/posts/${postId}/like`, {}, { headers: authHeaders() });
export const commentPost = (postId, text) => axios.post(`${API_BASE}/posts/${postId}/comment`, { text }, { headers: authHeaders() });

// Users
export const getUserByUsername = (username) => axios.get(`${API_BASE}/users/${username}`);
export const followUser = (userId) => axios.post(`${API_BASE}/users/${userId}/follow`, {}, { headers: authHeaders() });
