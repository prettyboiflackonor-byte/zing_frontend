package com.zingapp.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_profiles")
public class Profile {

    @Id
    private Long id;

    private String bio;
    private String profilePicUrl;
    private String bannerUrl;
    private int friends;

    @OneToOne
    @MapsId
    @JoinColumn(name = "id")
    private User user;

    // Constructor
    public Profile() {}

    public Profile(String bio, String profilePicUrl, String bannerUrl, int friends) {
        this.bio = bio;
        this.profilePicUrl = profilePicUrl;
        this.bannerUrl = bannerUrl;
        this.friends = friends;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }
    public void setId(Long id) {
        this.id = id;
    }

    public String getBio() {
        return bio;
    }
    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getProfilePicUrl() {
        return profilePicUrl;
    }
    public void setProfilePicUrl(String profilePicUrl) {
        this.profilePicUrl = profilePicUrl;
    }

    public String getBannerUrl() {
        return bannerUrl;
    }
    public void setBannerUrl(String bannerUrl) {
        this.bannerUrl = bannerUrl;
    }

    public int getFriends() {
        return friends;
    }
    public void setFriends(int friends) {
        this.friends = friends;
    }

    public User getUser() {
        return user;
    }
    public void setUser(User user) {
        this.user = user;
    }
}
