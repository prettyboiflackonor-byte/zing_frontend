import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";

function Profile() {
    // Use state
    const [posts, setPosts] = useState([]);
    const [likeCounts, setLikeCounts] = useState({}); // Track number of likes
    const [comments, setComments] = useState({});
    const [newComments, setNewComments] = useState({});
    const [profile, setProfile] = useState(null);

    const [bioInput, setBioInput] = useState("");
    const [isEditingBio, setIsEditingBio] = useState(false);

    const user = JSON.parse(localStorage.getItem("loggedInUser"));
    const userId = user?.id;

    // Get the logged in user to load correct profile
    useEffect(() => {
        if (!userId) return;

        axios.get(`http://localhost:8080/api/profiles/${userId}`)
            .then(response => setProfile(response.data))
            .catch(error => console.error("Feil ved henting av profil:", error));
    }, [userId]);

    // Update banner function
    const bannerInputRef = useRef(null);

    const handleBannerClick = () => {
        if (bannerInputRef.current) {
            bannerInputRef.current.click();
        }
    };

    const handleBannerChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            await axios.put(
                `http://localhost:8080/api/profiles/${userId}/banner`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            const res = await axios.get(`http://localhost:8080/api/profiles/${userId}`);
            setProfile(res.data);
        } catch (err) {
            console.error("Feil ved opplasting av banner:", err);
        }
    };
    
    // Update avatar function
    const avatarInputRef = useRef(null);

    const handleAvatarClick = () => {
        if (avatarInputRef.current) {
        avatarInputRef.current.click();
        }
    };

    const handleAvatarChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        try {
            await axios.put(
                `http://localhost:8080/api/profiles/${userId}/profile-image`,
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            const res = await axios.get(`http://localhost:8080/api/profiles/${userId}`);
            setProfile(res.data);
        } catch (err) {
        console.error("Feil ved opplasting:", err);
        }
    };

    // Function for the user's posts
    useEffect(() => {
        if (!userId) return;

        axios.get(`http://localhost:8080/posts/user/${userId}`)
            .then(response => setPosts(response.data))
            .catch(error => console.error("Feil ved henting av innlegg:", error));
    }, [userId]);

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
                    <div className="profile-banner" onClick={handleBannerClick}>
                        <img
                            src={profile.bannerUrl ||  "/Banner-placeholder.png"} // MÅ ENDRES
                            alt="Profile Banner"
                            className="profile-banner-img"
                        />
                        <input
                        type="file"
                        accept="image/*"
                        ref={bannerInputRef}
                        style={{ display: "none" }}
                        onChange={handleBannerChange}
                        />
                    </div>

                    {/* Profile Info */}
                    <div className="profile-info">
                        <div className="profile-left">
                            <div className="profile-avatar" onClick={handleAvatarClick}>
                                <img
                                    src={profile.profilePicUrl || "/ProfilePic-placeholder.jpg"} // MÅ ENDRES
                                    alt="Profile Avatar"
                                    className="profile-avatar-img"
                                />
                                <input
                                type="file"
                                accept="image/*"
                                ref={avatarInputRef}
                                style={{ display: "none" }}
                                onChange={handleAvatarChange}
                                />
                            </div>
                            <div>
                                <h1>{profile.firstName} {profile.lastName}</h1>
                                <p className="friends">Friends: {profile.friends}</p>
                            </div>
                        </div>
                        
                        <div className="profile-right">
                        
                            {isEditingBio ? (
                                <>
                                    <input
                                        value={bioInput}
                                        onChange={(e) => setBioInput(e.target.value)}
                                    />
                                    <button onClick={() => {
                                        axios.put(`http://localhost:8080/api/profiles/${userId}/bio`, bioInput, {
                                            headers: { "Content-Type": "text/plain" }
                                        }).then(() => {
                                            setIsEditingBio(false);
                                            axios.get(`http://localhost:8080/api/profiles/${userId}`)
                                                .then(res => setProfile(res.data));
                                        });
                                    }}>
                                        Lagre
                                    </button>
                                </>
                            ) : (
                                <>
                                    <p>Bio: {profile.bio}</p>
                                    <button
                                        className="edit-bio-btn"
                                        onClick={() => {
                                            setIsEditingBio(true);
                                            setBioInput(profile.bio);
                                        }}
                                    >
                                        Rediger bio
                                    </button>
                                </>
                            )}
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
