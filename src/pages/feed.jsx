import React, { useState } from "react";
import './feed.css';

function Feed() {
  const [likedPosts, setLikedPosts] = useState({});

  // Sample post data
  const posts = [
    {
      id: 1,
      caption: "My favorite meme",
      imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYNXz236wKkd-Amt3Aj-n3SOJ9lXPpQ6saEA&s",
      comments: ["Sheldon", "So funny!"],
    },
    {
      id: 2,
      caption: "I felt this one",
      imageUrl: "https://miro.medium.com/v2/resize:fit:1400/1*Yb2W5n4-ZyQZ8ggggHGCZA.png",
      comments: ["LOL!!", "So true!"],
    },
    {
        id:3,
        caption: "Making a superdupertrouperlong caption for testing purposes",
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
            <div className="caption">
              {post.caption}
            </div>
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
