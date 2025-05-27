import React, { useState, useEffect } from "react"; 
import axios from "axios";
import './post.css';
import Post from "../components/Post";

function Feed() {
  const [posts, setPosts] = useState([]); // Posts from backend
  const [likeCounts, setLikeCounts] = useState({});
// Likes 
  const [comments, setComments] = useState({}); 
  const [newComments, setNewComments] = useState({}); 
  const [likedPosts, setLikedPosts] = useState({}); 
  

  //  Fetch posts when component mounts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:8080/posts/details");
        setPosts(response.data);
  
        response.data.forEach(post => {
          fetchCommentsForPost(post.id);
          fetchLikeCount(post.id);
        });

      } catch (error) {
        console.error("Error fetching posts:", error);
      }
      
    };

    fetchPosts();
  }, []);

  // Fetch comments for a specific post
  const fetchCommentsForPost = async (postId) => {
    try {
      const response = await axios.get(`http://localhost:8080/comments/post/${postId}`);
      setComments(prev => ({
        ...prev,
        [postId]: response.data // response.data should be an array of CommentDTOs
      }));
    } catch (error) {
      console.error(`Error fetching comments for post ${postId}:`, error);
    }
  };


  // Likes
  const fetchLikeCount = async (postId) => {
    try {
      const response = await axios.get(`http://localhost:8080/likes/post/${postId}`);
      setLikeCounts(prev => ({
        ...prev,
        [postId]: response.data.length // count the likes
      }));
    } catch (err) {
      console.error("Failed to fetch like count:", err);
    }
  };
  
  const toggleLike = async (postId) => {

    const storedUser = localStorage.getItem("loggedInUser");
    const userId = storedUser ? JSON.parse(storedUser).id : null;
    if (!userId) {
      console.error("User not logged in");
    };
 
  
    const alreadyLiked = likedPosts[postId];
  
    try {
      if (alreadyLiked) {
        await axios.delete(`http://localhost:8080/likes/post/${postId}/user/${userId}`);
      } else {
        await axios.post("http://localhost:8080/likes", {
          postId: postId,
          userId: userId
        });
      }
  
      // Flip like status
      setLikedPosts(prev => ({
        ...prev,
        [postId]: !prev[postId]
      }));
  
      //  Refresh like count after toggle
      fetchLikeCount(postId);
  
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };
  
  

  //  Update input field for new comment
  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  // Add kommentar til backend og reloader comments for denne posten
  const handleAddComment = async (postId, event) => {

   const storedUser = localStorage.getItem("loggedInUser");
    const userId = storedUser ? JSON.parse(storedUser).id : null;
    if (!userId) {
      console.error("User not logged in");
    };

    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      try {
        await axios.post("http://localhost:8080/comments", {
          postId: postId,
          userId: userId,
          comment: newComments[postId].trim()
        });

        
        fetchCommentsForPost(postId);

        // Clear the comment input field for det ser good ut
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
      <Post
        posts={posts}
        likedPosts={likedPosts}
        likeCounts={likeCounts}
        comments={comments}  
        newComments={newComments}
        toggleLike={toggleLike}
        handleCommentChange={handleCommentChange}
        handleAddComment={handleAddComment}
      />
    </div>
  );
};

export default Feed;
