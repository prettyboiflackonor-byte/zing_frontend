import React, { useState, useEffect } from "react"; 
import axios from "axios";
import './post.css';
import Post from "../components/Post";

function Feed() {
  const [posts, setPosts] = useState([]);
  const [likeCounts, setLikeCounts] = useState({});
  const [comments, setComments] = useState({}); 
  const [newComments, setNewComments] = useState({}); 
  const [likedPosts, setLikedPosts] = useState({}); 

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await axios.get("http://localhost:8080/posts");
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

  const fetchCommentsForPost = async (postId) => {
    try {
      const response = await axios.get(`http://localhost:8080/comments/post/${postId}`);
      setComments(prev => ({
        ...prev,
        [postId]: response.data
      }));
    } catch (error) {
      console.error(`Error fetching comments for post ${postId}:`, error);
    }
  };

  const fetchLikeCount = async (postId) => {
    try {
      const response = await axios.get(`http://localhost:8080/likes/post/${postId}`);
      setLikeCounts(prev => ({
        ...prev,
        [postId]: response.data.length
      }));
    } catch (err) {
      console.error("Failed to fetch like count:", err);
    }
  };
  
  const toggleLike = async (postId) => {
    const userId = 1;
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

      setLikedPosts(prev => ({
        ...prev,
        [postId]: !prev[postId]
      }));

      fetchLikeCount(postId);
    } catch (err) {
      console.error("Failed to toggle like:", err);
    }
  };

  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value,
    }));
  };

  const handleAddComment = async (postId, event) => {
    const userId = 1;
    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      try {
        await axios.post("http://localhost:8080/comments", {
          postId: postId,
          userId: userId,
          comment: newComments[postId].trim()
        });

        fetchCommentsForPost(postId);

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
