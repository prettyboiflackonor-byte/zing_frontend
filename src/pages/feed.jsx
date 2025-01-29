import React, { useState } from "react";
import './feed.css';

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
  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  // Handles change in the comment field (sets "newComments" to whatever has been typed in the comment field)
  const handleCommentChange = (postId, value) => {
    setNewComments((prev) => ({
      ...prev,
      [postId]: value
    }));
  };


  // Add the comment from the comment field (if the comment is valid and the user presses enter then the comment is added to the list)
  const handleAddComment = (postId, event) => {
    if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
      setComments((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), newComments[postId].trim()]
      }));
      setNewComments((prev) => ({
        ...prev,
        [postId]: "" // empties the input field
      }));
    }
  };



  return (
    <div className="feed-container">
      {posts.map((post) => (
        <div key={post.id} className="post">
          <div className="feed-sidebar">
            <img 
              src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png" 
              alt="Profile-pic"
              className="Profilepic"
            />
            <button className="like-button" onClick={() => toggleLike(post.id)}>
              {likedPosts[post.id] ? "❤️" : "🤍"}
            </button>
          </div>

          <div className="image-card">
            <div className="caption">{post.caption}</div>
            <img src={post.imageUrl} alt="Post" className="image" />
          </div>

          <div className="comment-section">
            <div className="comments">
              {(comments[post.id] || []).map((comment, index) => (
                <div key={index} className="comment-item">
                  <img 
                    src="https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png" 
                    alt="User profile" 
                    className="comment-profile-pic"
                  />
                  <div className="comment-text">{comment}</div>
                </div>
              ))}
            </div>

            <div className="comment-input">
              <input
                type="text"
                placeholder="Comment..."
                value={newComments[post.id] || ""}
                onChange={(e) => handleCommentChange(post.id, e.target.value)}
                onKeyDown={(e) => handleAddComment(post.id, e)}
              />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;


