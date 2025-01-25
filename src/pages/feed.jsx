import React, { useState } from "react";
import './feed.css';

function Feed() {
  const [likedPosts, setLikedPosts] = useState({});

  // Sample post data
  const posts = [
    {
      id: 1,
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYNXz236wKkd-Amt3Aj-n3SOJ9lXPpQ6saEA&s",
      comments: ["Sheldon", "So funny!"],
    },
    {
      id: 2,
      imageUrl: "https://platform.polygon.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/22789967/Pokemon_Legends__Arceus_Artwork_3.jpg?quality=90&strip=all&crop=5%2C0%2C90%2C100&w=2400",
      comments: ["Beautiful view!", "Amazing shot!"],
    },
    {
        id:3,
        imageUrl: "https://global.discourse-cdn.com/codecademy/original/5X/3/c/8/5/3c85feecb4eb52a4d69ef0891cfbc495a1da7174.png",
        comments: ["I love memes", "So relatable"],
    }


  ];

  // Function to toggle like status
  const toggleLike = (postId) => {
    setLikedPosts((prev) => ({
      ...prev,
      [postId]: !prev[postId]
    }));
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
            <img 
              src={post.imageUrl} 
              alt="Post"
              className="image"
            />
          </div>

          <div className="comment-section">
            <div className="comments">
              {post.comments.map((comment, index) => (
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
              <input type="text" placeholder="Comment..." />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Feed;
