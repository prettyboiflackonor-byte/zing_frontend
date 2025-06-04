import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "./post.css";
import Post from "../components/Post";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [caption, setCaption] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const fileInputRef = useRef(null);

  const storedUser = localStorage.getItem("loggedInUser");
  const userId = storedUser ? JSON.parse(storedUser).id : null;

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get("http://localhost:8080/posts/details");
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  const handlePostSubmit = async () => {
    if (!caption.trim() && !imageFile) return;

    try {
      let imageId = null;

      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);

        const imageUploadRes = await axios.post(`http://localhost:8080/images/upload?profileId=${userId}`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });

        imageId = imageUploadRes.data.id;
      }

      await axios.post("http://localhost:8080/posts", {
        caption: caption.trim(),
        date: new Date().toISOString(),
        userId: userId,
        imageId: imageId,
      });

      setCaption("");
      setImageFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = null;
      }

      fetchPosts();
    } catch (err) {
  console.error("Feil ved opplasting av post:", err);

  if (err.response && err.response.status === 413) {
    alert("Filen er for stor!");
  } else {
    alert("Noe gikk galt under opplastingen. Vennligst prøv igjen senere.");
  }
}

  };

  return (
    <div className="feed-container">
      <div className="create-post">
        <h3>Lag innlegg</h3>
        <textarea
          placeholder="Legg ut en Zing..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />
        <div className="post-actions">
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImageFile(e.target.files[0])}
            ref={fileInputRef}
          />
          <button className="post-btn" onClick={handlePostSubmit}>
            Post
          </button>
        </div>
      </div>

      <Post posts={posts} />
    </div>
  );
}

export default Feed;
