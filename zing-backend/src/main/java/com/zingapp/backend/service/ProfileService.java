package com.zingapp.backend.service;

import com.zingapp.backend.model.Profile;
import com.zingapp.backend.repository.ProfileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.List;

@Service
public class ProfileService {

    private final ProfileRepository profileRepository;

    @Autowired
    public ProfileService(ProfileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    // Get all profiles in database
    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    // Find Profile with id
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }

    // Create Profile
    public Profile saveProfile(Profile profile) {
        return profileRepository.save(profile);
    }

    // Update bio
    public Profile updateBio(Long id, String newBio) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBio(newBio);
        return profileRepository.save(profile);
    }

    // Update Profile picture
    public Profile updateProfileImage(Long id, String imageUrl) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setProfilePicUrl(imageUrl);
        return profileRepository.save(profile);
    }

    // Update banner
    public Profile updateBanner(Long id, String bannerUrl) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBannerUrl(bannerUrl);
        return profileRepository.save(profile);
    }

    // Delete Profile
    public void deleteProfile(Long id) {
        profileRepository.deleteById(id);
    }
}