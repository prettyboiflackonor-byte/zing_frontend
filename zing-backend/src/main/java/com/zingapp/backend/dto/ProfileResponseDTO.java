package com.zingapp.backend.dto;

import com.zingapp.backend.model.Profile;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ProfileResponseDTO {

    private String bio;
    private String profilePicUrl;
    private String bannerUrl;
    private int friends;
    private String firstName;
    private String lastName;
    private String email;

    public ProfileResponseDTO(Profile profile) {
        this.bio = profile.getBio();
        this.profilePicUrl = profile.getProfilePicUrl();
        this.bannerUrl = profile.getBannerUrl();
        this.friends = profile.getFriends();

        this.firstName = profile.getUser().getFirstName();
        this.lastName = profile.getUser().getLastName();
        this.email = profile.getUser().getEmail();
    }

    public String getBio() {
        return bio;
    }
    public String getProfilePicUrl() {
        return profilePicUrl;
    }
    public String getBannerUrl() {
        return bannerUrl;
    }
    public int getFriends() {
        return friends;
    }
    public String getFirstName() {
        return firstName;
    }
    public String getLastName() {
        return lastName;
    }
    public String getEmail() {
        return email;
    }
}