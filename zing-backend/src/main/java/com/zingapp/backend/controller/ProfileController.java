package com.zingapp.backend.controller;

import com.zingapp.profile.dto.profileResponseDTO;
import com.zingapp.profile.model.profile;
import com.zingapp.profile.service.profileService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/profiles")
public class ProfileController {

    private final profileService profileService;

    @Autowired
    public ProfileController(profileService profileService) {
        this.profileService = profileService;
    }

    private profileResponseDTO mapToDto(Profile profile) {
        return new profileResponseDTO(profile);
    }

    // Get all profiles
    @GetMapping
    public ResponseEntity<List<profile>> getAllProfiles() {
        return ResponseEntity.ok(profileService.getAllProfiles());
    }

    // Find user Profile by id
    @GetMapping("/{id}")
    public ResponseEntity<profileResponseDTO> getProfileById(@PathVariable Long id) {
        return profileService.getProfileById(id)
                .map(profile -> ResponseEntity.ok(mapToDto(profile)))
                .orElse(ResponseEntity.notFound().build());
    }

    // Update bio
    @PutMapping("/{id}/bio")
    public ResponseEntity<profile> updateBio(@PathVariable Long id, @RequestBody String newBio) {
        return ResponseEntity.ok(profileService.updateBio(id, newBio));
    }

    // Update the Profile picture
    @PutMapping("/{id}/profile-image")
    public ResponseEntity<profile> updateProfileImage(@PathVariable Long id, @RequestBody String imageUrl) {
        return ResponseEntity.ok(profileService.updateProfileImage(id, imageUrl));
    }

    // Update the banner
    @PutMapping("/{id}/banner")
    public ResponseEntity<profile> updateBanner(@PathVariable Long id, @RequestBody String bannerUrl) {
        return ResponseEntity.ok(profileService.updateBanner(id, bannerUrl));
    }

    // Delete a Profile
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProfile(@PathVariable Long id) {
        profileService.deleteProfile(id);
        return ResponseEntity.noContent().build();
    }
}