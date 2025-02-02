import React, { useState } from "react";
import './post.css';
import Post from "../components/Post";


function Feed() {

  const [likedPosts, setLikedPosts] = useState({});
  const [comments, setComments] = useState({});
  const [newComments, setNewComments] = useState({});

 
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

  
  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

 
  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value
    }));
  };


 
  const handleAddComment = (postId, event) => {
    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      setComments((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newComments[postId].trim()]
      }));
      setNewComments((prev) => ({
        ...prev,
        [postId]: "" 
      }));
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