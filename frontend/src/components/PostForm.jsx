import React, { useState } from "react";

export default function PostForm({ onCreate }){
  const [image, setImage] = useState(null);
  const [caption, setCaption] = useState("");

  const handleFile = (e) => {
    setImage(e.target.files[0]);
  };

  const submit = async () => {
    if (!image) return alert("Choose an image");
    const fd = new FormData();
    fd.append("image", image);
    fd.append("caption", caption);
    await onCreate(fd);
    setImage(null);
    setCaption("");
    document.getElementById("post-file").value = "";
  };

  return (
    <div className="bg-white p-4 rounded border">
      <h3 className="font-semibold mb-2">Create Post</h3>
      <input id="post-file" type="file" accept="image/*" onChange={handleFile} className="mb-2"/>
      <input type="text" placeholder="Write a caption..." value={caption} onChange={e=>setCaption(e.target.value)} className="w-full p-2 border rounded mb-2"/>
      <button onClick={submit} className="bg-blue-600 text-white px-4 py-2 rounded">Post</button>
    </div>
  );
}
