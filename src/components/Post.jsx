import React from 'react';
import axios from 'axios';
import '../pages/post.css'; // Bruk feed-styling

function Post({ posts, likedPosts, comments, newComments, toggleLike, handleCommentChange, handleAddComment }) {
    return (
        <div id="post">
        {posts.map((post) => (
          <div key={post.id} className="post">
            <div className="feed-sidebar">
              <img
              //Hardcoded profile pic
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
                    //Hardcoded profile pic
                      src="https://www.meme-arsenal.com/memes/6406325102b1546e5ef8192c2ef4bda1.jpg" 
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

export default Post;