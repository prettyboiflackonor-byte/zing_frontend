import React, { useState } from "react";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";

function Profile() {
    // Use state
    const [likeCounts, setLikeCounts] = useState({}); // Track number of likes
    const [comments, setComments] = useState({});
    const [newComments, setNewComments] = useState({});

    const posts = [
        {
            id: 1,
            caption: "Enjoying a beautiful sunset! 🌅",
            imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Anatomy_of_a_Sunset-2.jpg/1200px-Anatomy_of_a_Sunset-2.jpg",
        },
        {
            id: 2,
            caption: "Loving this cute dog!",
            imageUrl: "https://upload.wikimedia.org/wikipedia/en/5/5f/Original_Doge_meme.jpg",
        }
    ];

    // Function to increment like count
    const toggleLike = (postId) => {
        setLikeCounts((prev) => ({
            ...prev,
            [postId]: (prev[postId] || 0) + 1, // Increase like count
        }));
    };

    // Handles change in the comment field
    const handleCommentChange = (postId, value) => {
        setNewComments((prev) => ({
            ...prev,
            [postId]: value
        }));
    };

    // Add the comment from the comment field
    const handleAddComment = (postId, event) => {
        if (event.key === "Enter" && newComments[postId]?.trim() !== "") {
            setComments((prev) => ({
                ...prev,
                [postId]: [...(prev[postId] || []), newComments[postId].trim()]
            }));
            setNewComments((prev) => ({
                ...prev,
                [postId]: "" // Empty the input field after submitting
            }));
        }
    };

    return (
        <div id="profile">
            {/* Profile Banner */}
            <div className="profile-banner">
                <img 
                    src="https://thumbs.dreamstime.com/b/greenland-arctic-nature-landscape-icebergs-ilulissat-icefjord-panoramic-banner-photo-scenery-ice-iceberg-157682440.jpg"
                    alt="Profile Banner" 
                    className="profile-banner-img" 
                />
            </div>

            {/* Profile Info */}
            <div className="profile-info">
                <div className="profile-left">
                    <div className="profile-avatar">
                        <img 
                            src="https://www.meme-arsenal.com/memes/6406325102b1546e5ef8192c2ef4bda1.jpg" 
                            alt="Profile Avatar" 
                            className="profile-avatar-img" 
                        />
                    </div>
                    <h1>John Doe</h1>
                </div>
                <div className="profile-right">
                    <p>Bio: I love coffee</p>
                    <p>Friends: 20</p>
                </div>
            </div>
            <div className='feed-container'>
            {/* Profile Posts */}
            <Post
                posts={posts}
                likeCounts={likeCounts} // Pass likeCounts instead of likedPosts
                comments={comments}
                newComments={newComments}
                toggleLike={toggleLike}
                handleCommentChange={handleCommentChange}
                handleAddComment={handleAddComment}
            />
            </div>
        </div>
    );
}

export default Profile;
