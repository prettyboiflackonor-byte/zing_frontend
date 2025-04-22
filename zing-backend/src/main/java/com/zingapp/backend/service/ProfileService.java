package com.zingapp.backend.service;

import com.zingapp.profile.model.profile;
import com.zingapp.profile.repository.profileRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;
import java.util.List;

@Service
public class ProfileService {

    private final profileRepository profileRepository;

    @Autowired
    public ProfileService(profileRepository profileRepository) {
        this.profileRepository = profileRepository;
    }

    // Get all profiles in database
    public List<profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    // Find Profile with id
    public Optional<profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }

    // Create Profile
    public profile saveProfile(profile profile) {
        return profileRepository.save(profile);
    }

    // Update bio
    public profile updateBio(Long id, String newBio) {
        profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBio(newBio);
        return profileRepository.save(profile);
    }

    // Update Profile picture
    public profile updateProfileImage(Long id, String imageUrl) {
        profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setProfilePicUrl(imageUrl);
        return profileRepository.save(profile);
    }

    // Update banner
    public profile updateBanner(Long id, String bannerUrl) {
        profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBannerUrl(bannerUrl);
        return profileRepository.save(profile);
    }

    // Delete Profile
    public void deleteProfile(Long id) {
        profileRepository.deleteById(id);
    }
}