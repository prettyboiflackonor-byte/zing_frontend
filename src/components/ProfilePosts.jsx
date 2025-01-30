import React from "react";
import "../pages/feed.css"; 

function ProfilePosts({ posts }) {  // 🔹 Endret funksjonsnavn til ProfilePosts
  return (
    <div className="profile-container">
      <h1>My Profile</h1>
      {posts.map((post) => (
        <div key={post.id} className="post">
          <h3>{post.caption}</h3>
          <img src={post.imageUrl} alt="Post" />
        </div>
      ))}
    </div>
  );
}

export default ProfilePosts; // 🔹 Endret eksportnavnet riktig