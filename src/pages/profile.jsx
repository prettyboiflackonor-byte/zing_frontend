import React from "react";
import "../assets/profile.css";
import avatar from '../assets/Images/profile-picture.png';
import banner from '../assets/Images/banner.png';
import ProfilePosts from "../components/ProfilePosts.jsx";

function Profile() {
    // 🔹 Eksempel-data for brukerens innlegg (erstatt med API-data senere)
    const userPosts = [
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


    return (
        <div className="profile-page">
            {/* Profil-banner */}
            <div className="profile-banner">
                <img 
                    src="https://thumbs.dreamstime.com/b/greenland-arctic-nature-landscape-icebergs-ilulissat-icefjord-panoramic-banner-photo-scenery-ice-iceberg-157682440.jpg"
                    alt="Profile Banner" 
                    className="profile-banner-img" 
                />
            </div>

            {/* Profil-info */}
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

            {/* 🔹 Bruk ProfilePosts for innlegg */}
            <div className="profile-posts">
                <h2>This user's posts</h2>
                <ProfilePosts posts={userPosts} /> {/* 👈 Dynamisk visning av innlegg */}
            </div>
        </div>
    );
}

export default Profile;