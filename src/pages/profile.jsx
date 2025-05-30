import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";

function Profile() {
  const [posts, setPosts] = useState([]);
  const [profile, setProfile] = useState(null);
  const [bioInput, setBioInput] = useState("");
  const [isEditingBio, setIsEditingBio] = useState(false);

  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const userId = user?.id;

  const bannerInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  useEffect(() => {
    if (!userId) return;

    axios.get(`http://localhost:8080/api/profiles/${userId}`)
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("Feil ved henting av profil:", err));

    axios.get(`http://localhost:8080/posts/details/user/${userId}`)
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Feil ved henting av innlegg:", err));
  }, [userId]);

  const handleBannerClick = () => bannerInputRef.current?.click();

  const handleBannerChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.post(`http://localhost:8080/images/uploadBannerImage?profileId=${userId}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

      const res = await axios.get(`http://localhost:8080/api/profiles/${userId}`);
      setProfile(res.data);
    } catch (err) {
      console.error("Feil ved opplasting av banner:", err);
    }
  };

  const handleAvatarClick = () => avatarInputRef.current?.click();

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.post(`http://localhost:8080/images/uploadProfileImage?profileId=${userId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const res = await axios.get(`http://localhost:8080/api/profiles/${userId}`);
      setProfile(res.data);
    } catch (err) {
      console.error("Feil ved opplasting:", err);
    }
  };

  return (
    <div id="profile">
      {profile ? (
        <>
          <div className="profile-banner" onClick={handleBannerClick}>
            <img
              src={profile.bannerUrl ? `http://localhost:8080${profile.bannerUrl}` : "/Banner-placeholder.png"}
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

          <div className="profile-info">
            <div className="profile-left">
              <div className="profile-avatar" onClick={handleAvatarClick}>
                <img
                  src={profile.profilePicUrl ? `http://localhost:8080${profile.profilePicUrl}` : "/ProfilePic-placeholder.jpg"}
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
                  <button className="edit-bio-btn" onClick={() => {
                    setIsEditingBio(true);
                    setBioInput(profile.bio);
                  }}>
                    Rediger bio
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="feed-container">
            <Post posts={posts} />
          </div>
        </>
      ) : (
        <p>Laster profil...</p>
      )}
    </div>
  );
}

export default Profile;
