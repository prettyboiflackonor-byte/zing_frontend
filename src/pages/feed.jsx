import React, { useState } from "react";
import axios from "axios";
import './post.css';
import Post from "../components/Post";

function Feed() {
  //Use state
  const [likedPosts, setLikedPosts] = useState({});
  const [comments, setComments] = useState({});
  const [newComments, setNewComments] = useState({});

  // Sample post data
  const posts = [
    {
      id: 1,
      caption: "My favorite meme",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYNXz236wKkd-Amt3Aj-n3SOJ9lXPpQ6saEA&s",
      comments: [],
    },
    {
      id: 2,
      caption: "I felt this one",
      imageUrl: "https://miro.medium.com/v2/resize:fit:1400/1*Yb2W5n4-ZyQZ8ggggHGCZA.png",
      comments: [],
    },
    {
      id:3,
      caption: "Making a superdupertrouperlong caption for testing purposes",
      imageUrl: "https://global.discourse-cdn.com/codecademy/original/5X/3/c/8/5/3c85feecb4eb52a4d69ef0891cfbc495a1da7174.png",
      comments: [],
    }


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
    

  // Handles change in the comment field (sets "newComments" to whatever has been typed in the comment field)
  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value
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
    <div id="post">
      <Post
        posts={posts}
        likedPosts={likedPosts}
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