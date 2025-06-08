package com.zingapp.backend.controller;

import com.zingapp.backend.model.Image;
import com.zingapp.backend.model.Profile;
import com.zingapp.backend.repository.ImageRepository;
import com.zingapp.backend.repository.ProfileRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/images")
@CrossOrigin(origins = "*")
public class ImageController {

    private final ImageRepository imageRepository;  //Injections
    private final ProfileRepository profileRepository;
    private static final Logger logger = LoggerFactory.getLogger(ImageController.class);

    public ImageController(ImageRepository imageRepository, ProfileRepository profileRepository) {
        this.imageRepository = imageRepository;
        this.profileRepository = profileRepository;
    }

    @PostMapping("/upload")
    public ResponseEntity<Image> uploadImage
            (@RequestParam("file") MultipartFile file,
             @RequestParam("profileId") Long profileId){
        try {
            // Lagre bildet til lokal mappe
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filepath = Paths.get("uploads", filename);
            Files.createDirectories(filepath.getParent());
            Files.write(filepath, file.getBytes());

            // Lagre metadata i databasen
            Image image = new Image();
            image.setUrl("/uploads/" + filename);
            image.setUploadedAt(LocalDateTime.now());
            image.setImageType("POST");

            Profile profile = profileRepository.findById(profileId)
                    .orElseThrow(() -> new RuntimeException("Profile not found"));
            image.setProfile(profile);


            Image saved = imageRepository.save(image);
            return ResponseEntity.ok().body(saved);

        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/uploadProfileImage")
    public ResponseEntity<Image> uploadProfileImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("profileId") Long profileId
    ) {
        try {
            // Lagre bildet til filsystemet
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filepath = Paths.get("uploads", filename);
            Files.createDirectories(filepath.getParent());
            Files.write(filepath, file.getBytes());

            // Opprett og lagre bildet i databasen
            Image newImage = new Image();
            newImage.setUrl("/uploads/" + filename);
            newImage.setUploadedAt(LocalDateTime.now());
            newImage.setImageType("PROFILE_PIC");
            Image savedImage = imageRepository.save(newImage);

            // Hent profil
            Profile profile = profileRepository.findById(profileId)
                    .orElseThrow(() -> new RuntimeException("Profile not found"));

            // Slett gammelt profilbilde (fjern referansen først)
            Optional<Image> existingProfileImage = imageRepository.findFirstByProfileIdAndImageType(profileId, "PROFILE_PIC");
            existingProfileImage.ifPresent(oldImage -> {
                profile.setProfileImage(null);
                profileRepository.save(profile);
                imageRepository.delete(oldImage);
            });

            // Sett nytt bilde på profil
            savedImage.setProfile(profile);
            imageRepository.save(savedImage);

            profile.setProfileImage(savedImage);
            profileRepository.save(profile);

            return ResponseEntity.ok(savedImage);

        } catch (IOException e) {
            logger.error("Failed to upload image", e);
            return ResponseEntity.internalServerError().build();
        }
    }


    @PostMapping("/uploadBannerImage")
    public ResponseEntity<Image> uploadBannerImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("profileId") Long profileId
    ) {
        try {
            // Lagre bildet til filsystemet
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filepath = Paths.get("uploads", filename);
            Files.createDirectories(filepath.getParent());
            Files.write(filepath, file.getBytes());

            // Opprett og lagre bildet i databasen
            Image newImage = new Image();
            newImage.setUrl("/uploads/" + filename);
            newImage.setUploadedAt(LocalDateTime.now());
            newImage.setImageType("BANNER");
            Image savedImage = imageRepository.save(newImage);

            // Hent profil
            Profile profile = profileRepository.findById(profileId)
                    .orElseThrow(() -> new RuntimeException("Profile not found"));

            // Slett gammelt bannerbilde (fjern referansen først)
            Optional<Image> existingBannerImage = imageRepository.findFirstByProfileIdAndImageType(profileId, "BANNER");
            existingBannerImage.ifPresent(oldImage -> {
                profile.setBannerImage(null);
                profileRepository.save(profile);
                imageRepository.delete(oldImage);
            });

            // Sett nytt bilde på profil
            savedImage.setProfile(profile);
            imageRepository.save(savedImage);

            profile.setBannerImage(savedImage);
            profileRepository.save(profile);

            return ResponseEntity.ok(savedImage);

        } catch (IOException e) {
            logger.error("Failed to upload image", e);
            return ResponseEntity.internalServerError().build();
        }
    }




    @GetMapping("/profile/{profileId}/profileImage")
    public ResponseEntity<Image> getProfileImage(@PathVariable Long profileId) {
        Optional<Image> image = imageRepository.findFirstByProfileIdAndImageType(profileId, "PROFILE_PIC");
        return image.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/profile/{profileId}/bannerImage")
    public ResponseEntity<Image> getBannerImage(@PathVariable Long profileId) {
        Optional<Image> image = imageRepository.findFirstByProfileIdAndImageType(profileId, "BANNER");
        return image.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }



}

