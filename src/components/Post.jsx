import React from 'react';
import axios from 'axios';
import '../pages/post.css'; // Bruk feed-styling

function Post({ posts, likeCounts, comments, newComments, toggleLike, handleCommentChange, handleAddComment }) {
    return (
        <div id="post">

            <div className="create-post">
                    <h3>Lag innlegg</h3>
                    <textarea placeholder="Legg ut en Zing..."></textarea>
                    <div className="post-actions">
                      <input type="file" accept="image" />
                      <button className="post-btn">Post</button>
                    </div>
                  </div>
            {posts.map((post) => (
                <div key={post.id} className="post">
                  
                    
                    {/* Sidebar with Profile Picture */}
                    <div className="feed-sidebar">
                        <img
                            src="https://www.meme-arsenal.com/memes/6406325102b1546e5ef8192c2ef4bda1.jpg" 
                            alt="Profile-pic"
                            className="Profilepic"
                        />
                        <h3>John doe</h3>
                    </div>

                    {/* Image and Caption */}
                    <div className="image-card">
                        <div className="caption">{post.caption}</div>
                        <img src={post.imageUrl} alt="Post" className="image" />
                    </div>

                    {/* Thin separator */}
                    <div className="image-separator"></div>

                    {/* Like button and counter */}
                    <div className="like-button-container">
                        <button className="like-button" onClick={() => toggleLike(post.id)}>
                             Like
                        </button>
                        <span className="like-count">{likeCounts[post.id] ?? 0} likes</span>
                    </div>

                    {/* Comments Section */}
                    <div className="comment-section">
                        <div className="comments">
                            {(comments[post.id] || []).map((comment, index) => (
                                <div key={index} className="comment-item">
                                    <img 
                                        src="https://www.meme-arsenal.com/memes/6406325102b1546e5ef8192c2ef4bda1.jpg" 
                                        alt="User profile" 
                                        className="comment-profile-pic"
                                    />
                                    <div className="comment-text">{comment}</div>
                                </div>
                            ))}
                        </div>

                        {/* Comment Input */}
                        <div className="comment-input">
                            <input
                                type="text"
                                placeholder="Skriv en kommentar..."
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
