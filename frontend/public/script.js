// Fetch posts from backend JSON (or static file)
fetch('http://localhost:5000/api/posts')
  .then(response => response.json())
  .then(posts => {
    const container = document.getElementById("posts-container");

    posts.forEach(post => {
      const postElement = document.createElement("div");
      postElement.classList.add("post");

      postElement.innerHTML = `
        <div class="post-header">
          <img src="${post.user.avatar}" alt="${post.user.username}">
          <strong>${post.user.username}</strong>
        </div>
        <img src="${post.image}" alt="Post image">
        <div class="post-caption">
          <p><strong>${post.user.username}</strong> ${post.caption}</p>
          <small>${new Date(post.createdAt).toLocaleString()}</small>
        </div>
      `;

      container.appendChild(postElement);
    });
  })
  .catch(err => console.error("Error loading posts:", err));
