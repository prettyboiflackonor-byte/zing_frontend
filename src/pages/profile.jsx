import React from "react";
import "../assets/profile.css";
import avatar from '../assets/Images/profile-picture.png';
import banner from '../assets/Images/banner.png';
import doge from '../assets/Images/doge.jpg';

function Profile() {
    return (
        <div className="profile-page">
            {/* Profil-banner */}
            <div className="profile-banner">
                <img 
                    src={banner}
                    alt="Profile Banner" 
                    className="profile-banner-img" 
                />
            </div>

            {/* Profil-info */}
            <div className="profile-info">
                <div className="profile-left">
                    <div className="profile-avatar">
                        <img 
                            src={avatar} 
                            alt="Profile Avatar" 
                            className="profile-avatar-img" 
                        />
                        </div>
                    <h1>Profile Name</h1>
                </div>
                <div className="profile-right">
                    <p>Bio: This is my bio</p>
                    <p>Friends: 0</p>
                </div>
            </div>

            {/* Post-seksjon */}
            <div className="profile-posts">
                <h2>This user's posts</h2>
                <div className="post">
                    <img 
                        src={doge} 
                        alt="Post" 
                        className="post-img" 
                    />
                    <div className="post-details">
                        <h3>Comments:</h3>  
                            <p>User: Doggo</p>
                            <p>User: Doge</p>
                        <input type="text" placeholder="Comment..." className="comment-box" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Profile;