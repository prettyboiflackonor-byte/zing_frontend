import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import "../assets/profile.css";
import "./post.css";
import Post from "../components/Post";
import { useParams } from "react-router-dom";

function Profile() {
    const [posts, setPosts] = useState([]);
    const [profile, setProfile] = useState(null);
    const [bioInput, setBioInput] = useState("");
    const [isEditingBio, setIsEditingBio] = useState(false);

    const { userId: profileUserId } = useParams(); // hvem sin profil vi ser på
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const loggedInUserId = loggedInUser?.id;


    const bannerInputRef = useRef(null);
    const avatarInputRef = useRef(null);

  useEffect(() => {
    // Get the correct profile for the logged in user
    if (!profileUserId) return;

    axios.get(`http://localhost:8080/api/profiles/${profileUserId}`)
        .then((res) => {
            setProfile(res.data);
            fetchFollowerCount();
        })
        .catch((err) => console.error("Error while fetching profile:", err));

    if (profileUserId !== loggedInUserId) {
    axios.get(`http://localhost:8080/api/follow/isFollowing?followerId=${loggedInUserId}&followingId=${profileUserId}`)
        .then(res => setIsFollowing(res.data))
        .catch(err => console.error("Error fetching follow-status:", err));
    }

    axios.get(`http://localhost:8080/posts/details/user/${profileUserId}`)
        .then((res) => setPosts(res.data))
        .catch((err) => console.error("Error while fetching posts:", err));
  }, [profileUserId, loggedInUserId]);


  // Change banner function
  const handleBannerClick = () => bannerInputRef.current?.click();

  const handleBannerChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.put(`http://localhost:8080/api/profiles/${profileUserId}/banner`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      const res = await axios.get(`http://localhost:8080/api/profiles/${profileUserId}`);

      setProfile(res.data);
    } catch (err) {
      console.error("Feil ved opplasting av banner:", err);
    }
  };

  // Change avatar function
  const handleAvatarClick = () => avatarInputRef.current?.click();

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append("file", file);
    try {
      await axios.put(`http://localhost:8080/api/profiles/${profileUserId}/profile-image`, formData, {

        headers: { "Content-Type": "multipart/form-data" },
      });
      const res = await axios.get(`http://localhost:8080/api/profiles/${profileUserId}`);
      setProfile(res.data);
    } catch (err) {
      console.error("Feil ved opplasting:", err);
    }
  };

  // Function to handle followers
  const [isFollowing, setIsFollowing] = useState(false);
  const [hovering, setHovering] = useState(false);

  const handleFollow = async () => {
    try {
        await axios.post(`http://localhost:8080/api/follow/${profileUserId}?followerId=${loggedInUserId}`);
        setIsFollowing(true);
        fetchFollowerCount();
    } catch (error) {
        console.error("Error trying to follow:", error);
    }
  };

    const handleUnfollow = async () => {
        console.log("Unfollow trykket");
        try {
            await axios.delete(`http://localhost:8080/api/follow/${profileUserId}?followerId=${loggedInUserId}`);
            setIsFollowing(false);
            fetchFollowerCount();
        } catch (error) {
            console.error("Error trying to unfollow:", error);
        }
    };
  // Function to get total followers
  const [followerCount, setFollowerCount] = useState(0);

  const fetchFollowerCount = async () => {
    try {
        const response = await axios.get(`http://localhost:8080/api/follow/count/${profileUserId}`);
        setFollowerCount(response.data);
    } catch (err) {
        console.error("Kunne ikke hente antall følgere:", err);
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
                <p className="friends">Followers: {followerCount}</p>
              </div>
              <div>
                {String(profileUserId) !== String(loggedInUserId) &&  (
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
                <>
                  <input
                    value={bioInput}
                    onChange={(e) => setBioInput(e.target.value)}
                  />
                  <button onClick={() => {
                    axios.put(`http://localhost:8080/api/profiles/${profileUserId}/bio`, bioInput, {
                      headers: { "Content-Type": "text/plain" }
                    }).then(() => {
                      setIsEditingBio(false);
                      axios.get(`http://localhost:8080/api/profiles/${profileUserId}`)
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
            {posts.length > 0 ? (
                <Post posts={posts} />
            ) : (
                <p className="no-posts-message">
                    This user doesn't have any posts yed.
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
