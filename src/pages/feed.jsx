import React, { useState } from "react";
import axios from "axios";
import './post.css';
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

    // Function to change liked state of a post
    const toggleLike = async (postId) => {
      const userId = 1; // Replace with actual logged-in user ID
    
      try {
        await axios.post("http://localhost:8080/likes", {
          postId: postId,
          userId: userId
        });
    
        // Optional: fetch like count again or update local state
        console.log("Liked post", postId);
      } catch (err) {
        console.error("Failed to like post:", err);
      }
    };
    

  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };


  // Add the comment from the comment field (if the comment is valid and the user presses enter then the comment is added to the list)
  const handleAddComment = async (postId, event) => {
    const userId = 1; // Replace with real user from api laterz
    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      try {
        const response = await axios.post("http://localhost:8080/comments", {
          postId: postId,
          userId: userId,
          comment: newComments[postId].trim()
        });
  
        const addedComment = response.data.comment;
  
        setComments((prev) => ({
          ...prev,
          [postId]: [...(prev[postId] || []), addedComment]
        }));
  
        setNewComments((prev) => ({
          ...prev,
          [postId]: ""
        }));
      } catch (err) {
        console.error("Failed to add comment:", err);
      }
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
