package com.zingapp.backend.service;

import com.zingapp.backend.model.Image;
import com.zingapp.backend.repository.ImageRepository;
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
    private ImageRepository imageRepository;


    // Get all profiles in database
    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    // Find Profile with id
    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }


    // Update bio
    public Profile updateBio(Long id, String newBio) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBio(newBio);
        return profileRepository.save(profile);
    }

    // Update Profile picture
    public Profile updateProfileImage(Long id, Long imageId) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        Image image = imageRepository.findById(imageId)
                .orElseThrow(() -> new RuntimeException("Image not found"));

        profile.setProfileImage(image);
        return profileRepository.save(profile);
    }


    // Update banner
    public Profile updateBanner(Long id, Long imageId) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        Image image = imageRepository.findById(imageId)
                .orElseThrow(() -> new RuntimeException("Image not found"));

        profile.setBannerImage(image);
        return profileRepository.save(profile);
    }




}