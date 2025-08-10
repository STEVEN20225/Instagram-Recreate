// backend/data/mockData.js

export const users = [
  { id: 1, username: "estif", password: "123", avatar: "avatar1.png" },
  { id: 2, username: "alice", password: "abc", avatar: "avatar2.png" }
];

export const posts = [
  { id: 1, userId: 1, image: "post1.jpg", caption: "Hello world!", createdAt: new Date() },
  { id: 2, userId: 2, image: "post2.jpg", caption: "Nice day!", createdAt: new Date() }
];
