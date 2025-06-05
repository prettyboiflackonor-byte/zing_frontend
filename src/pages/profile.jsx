import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";
import { useParams } from "react-router-dom";

function Profile() {
  const { profileId } = useParams();
  const [posts, setPosts] = useState([]);
  const [profile, setProfile] = useState(null);
  const [bioInput, setBioInput] = useState("");
  const [isEditingBio, setIsEditingBio] = useState(false);

  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  const userId = user?.id;

  const bannerInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  const [isFollowing, setIsFollowing] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [followerCount, setFollowerCount] = useState(0);

  useEffect(() => {
    if (!profileId) return;

    axios.get(`http://localhost:8080/api/profiles/${profileId}`)
      .then((res) => {
        setProfile(res.data);
        fetchFollowerCount();
      })
      .catch((err) => console.error("Error while fetching profile:", err));

    if (parseInt(profileId) !== userId) {
      axios.get(`http://localhost:8080/api/follow/isFollowing?followerId=${userId}&followingId=${profileId}`)
        .then(res => setIsFollowing(res.data))
        .catch(err => console.error("Error fetching follow-status:", err));
    }

    axios.get(`http://localhost:8080/posts/details/user/${profileId}`)
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Error while fetching posts:", err));
  }, [profileId, userId]);

  const handleBannerClick = () => bannerInputRef.current?.click();

  const handleBannerChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.post(`http://localhost:8080/images/uploadBannerImage?profileId=${profileId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const res = await axios.get(`http://localhost:8080/api/profiles/${profileId}`);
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
      await axios.post(`http://localhost:8080/images/uploadProfileImage?profileId=${profileId}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const res = await axios.get(`http://localhost:8080/api/profiles/${profileId}`);
      setProfile(res.data);
    } catch (err) {
      console.error("Feil ved opplasting:", err);
    }
  };

  const handleFollow = async () => {
    try {
      await axios.post(`http://localhost:8080/api/follow/${profileId}?followerId=${userId}`);
      setIsFollowing(true);
      fetchFollowerCount();
    } catch (error) {
      console.error("Error trying to follow:", error);
    }
  };

  const handleUnfollow = async () => {
    try {
      await axios.delete(`http://localhost:8080/api/follow/${profileId}?followerId=${userId}`);
      setIsFollowing(false);
      fetchFollowerCount();
    } catch (error) {
      console.error("Error trying to unfollow:", error);
    }
  };

  const fetchFollowerCount = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/follow/count/${profileId}`);
      setFollowerCount(response.data);
    } catch (err) {
      console.error("Kunne ikke hente antall følgere:", err);
    }
  };

  const fetchPosts = () => { //Trenger denne for å kunne slette poster i Profile siden
  axios.get(`http://localhost:8080/posts/details/user/${profileId}`)
    .then((res) => setPosts(res.data))
    .catch((err) => console.error("Error while fetching posts:", err));
};


  return (
    <div id="profile">
      {profile ? (
        <>
          <div
          className={`profile-banner ${String(profileId) === String(userId) ? "editable" : ""}`} 
          onClick={String(profileId) === String(userId) ? handleBannerClick : undefined}
          >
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
              <div
              className={`profile-avatar ${String(profileId) === String(userId) ? "editable" : ""}`}
              onClick={String(profileId) === String(userId) ? handleAvatarClick : undefined}
              >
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
                <p className="friends">Followers: {followerCount}</p>
              </div>
              <div>
                {String(profileId) !== String(userId) && (
                  <button
                    onClick={isFollowing ? handleUnfollow : handleFollow}
                    onMouseEnter={() => setHovering(true)}
                    onMouseLeave={() => setHovering(false)}
                  >
                    {isFollowing ? (hovering ? "Unfollow" : "Followed") : "Follow"}
                  </button>
                )}
              </div>
            </div>

            <div className="profile-right">
              {isEditingBio ? (
                String(profileId) === String(userId) && (
                  <>
                    <input
                      value={bioInput}
                      onChange={(e) => setBioInput(e.target.value)}
                    />
                    <button
                      onClick={() => {
                        axios.put(`http://localhost:8080/api/profiles/${profileId}/bio`, bioInput, {
                          headers: { "Content-Type": "text/plain" }
                      }).then(() => {
                        setIsEditingBio(false);
                        axios.get(`http://localhost:8080/api/profiles/${profileId}`)
                          .then(res => setProfile(res.data));
                      });
                    }}
                  >
                    Lagre
                  </button>
                </>
                )
              ) : (
                <>
                  <p>Bio: {profile.bio}</p>
                  {String(profileId) === String(userId) && (
                    <button
                      className="edit-bio-btn"
                      onClick={() => {
                        setIsEditingBio(true);
                        setBioInput(profile.bio);
                      }}
                    >
                    Rediger bio
                    </button>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="feed-container">
            {posts.length > 0 ? (
              <Post posts={posts} fetchPosts={fetchPosts}/>
            ) : (
              <p className="no-posts-message">
                This user doesn't have any posts yet.
              </p>
            )}
          </div>
        </>
      ) : (
        <p>Laster profil...</p>
      )}
    </div>
  );
}

export default Profile;
