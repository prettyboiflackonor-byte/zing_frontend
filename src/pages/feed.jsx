import React, { useState } from "react";
import "./post.css";
import Post from "../components/Post";

function Feed() {
  const [likeCounts, setLikeCounts] = useState({});
  const [comments, setComments] = useState({});
  const [newComments, setNewComments] = useState({});

  const posts = [
    {
      id: 1,
      caption:"Dette er innholdet i posten. Her kan brukere dele sine tanker og oppdateringer.",
      imageUrl:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYNXz236wKkd-Amt3Aj-n3SOJ9lXPpQ6saEA&s",
    },
    {
      id: 2,
      caption:"En annen post med forskjellige tanker og oppdateringer. Modern design!",
      imageUrl:
        "https://miro.medium.com/v2/resize:fit:1400/1*Yb2W5n4-ZyQZ8ggggHGCZA.png",
    },
    {
      id: 3,
      caption:"En post uten et bilde...",
      imageUrl:"",
    },
  ];

  const toggleLike = (postId) => {
    setLikeCounts((prev) => ({
      ...prev,
      [postId]: (prev[postId] || 0) + 1, // Increment like count
    }));
  };

  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  const handleAddComment = (postId, event) => {
    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      setComments((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newComments[postId].trim()],
      }));
      setNewComments((prev) => ({
        ...prev,
        [postId]: "",
      }));
    }
  };

  return (
    <div className="feed-container">
      {/* Posts Section */}
      <Post
        posts={posts}
        likeCounts={likeCounts}
        comments={comments}
        newComments={newComments}
        toggleLike={toggleLike}
        handleCommentChange={handleCommentChange}
        handleAddComment={handleAddComment}
      />
    </div>
  );
}

export default Feed;
