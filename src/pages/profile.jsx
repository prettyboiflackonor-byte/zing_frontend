import React, { useState, useEffect } from "react";
import axios from "axios";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";

function Profile() {
    // Use state
    const [likeCounts, setLikeCounts] = useState({}); // Track number of likes
    const [comments, setComments] = useState({});
    const [newComments, setNewComments] = useState({});
    const [profile, setProfile] = useState(null);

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

    useEffect(() => {
        axios.get("http://localhost:8080/api/profiles/1")
            .then(response => setProfile(response.data))
            .catch(error => console.error("Feil ved henting av profil:", error));
    }, []);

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
            {profile ? (
                <>
                    {/* Profile Banner */}
                    <div className="profile-banner">
                        <img
                            src={profile.bannerUrl}
                            alt="Profile Banner"
                            className="profile-banner-img"
                        />
                    </div>

                    {/* Profile Info */}
                    <div className="profile-info">
                        <div className="profile-left">
                            <div className="profile-avatar">
                                <img
                                    src={profile.profilePicUrl}
                                    alt="Profile Avatar"
                                    className="profile-avatar-img"
                                />
                            </div>
                            <h1>{profile.firstName} {profile.lastName}</h1>
                        </div>
                        <div className="profile-right">
                            <p>Bio: {profile.bio}</p>
                            <p>Friends: {profile.friends}</p>
                        </div>
                    </div>

                    <div className="feed-container">
                        <Post
                            posts={posts}
                            likeCounts={likeCounts}
                            comments={comments}
                            newComments={newComments}
                            toggleLike={toggleLike}
                            handleCommentChange={handleCommentChange}
                            handleAddComment={handleAddComment}
                        />
                    </div>
                </>
            ) : (
                <p>Laster profil...</p>
            )}
        </div>
    );
}

export default Profile;
