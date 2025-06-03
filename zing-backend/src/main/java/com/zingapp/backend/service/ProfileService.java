package com.zingapp.backend.service;

import com.zingapp.backend.model.Image;
import com.zingapp.backend.dto.ProfileDTO;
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
    private final ImageRepository imageRepository;

    @Autowired
    public ProfileService(ProfileRepository profileRepository, ImageRepository imageRepository) {
        this.profileRepository = profileRepository;
        this.imageRepository = imageRepository;
    }

    public List<Profile> getAllProfiles() {
        return profileRepository.findAll();
    }

    public Optional<Profile> getProfileById(Long id) {
        return profileRepository.findById(id);
    }

    public ProfileDTO getProfileDto(Long profileId) {
        Profile profile = profileRepository.findById(profileId)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        ProfileDTO dto = new ProfileDTO();
        dto.setId(profile.getId());
        dto.setBio(profile.getBio());
        dto.setFriends(profile.getFriends());

        Optional<Image> profilePic = imageRepository.findFirstByProfileIdAndImageType(profileId, "PROFILE_PIC");
        Optional<Image> bannerPic = imageRepository.findFirstByProfileIdAndImageType(profileId, "BANNER");

        dto.setProfilePicUrl(profilePic.map(Image::getUrl).orElse(null));
        dto.setBannerUrl(bannerPic.map(Image::getUrl).orElse(null));

        return dto;
    }

    public Profile updateBio(Long id, String newBio) {
        Profile profile = profileRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Profile not found"));
        profile.setBio(newBio);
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
