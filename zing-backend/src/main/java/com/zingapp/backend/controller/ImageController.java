package com.zingapp.backend.controller;

import com.zingapp.backend.model.Image;
import com.zingapp.backend.model.Profile;
import com.zingapp.backend.repository.ImageRepository;
import com.zingapp.backend.repository.ProfileRepository;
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
            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filepath = Paths.get("uploads", filename);
            Files.createDirectories(filepath.getParent());
            Files.write(filepath, file.getBytes());

            // Slett gammelt bilde hvis det finnes
            Optional<Image> existingProfileImage = imageRepository.findFirstByProfileIdAndImageType(profileId, "PROFILE_PIC");
            existingProfileImage.ifPresent(imageRepository::delete);


            Image image = new Image();
            image.setUrl("/uploads/" + filename);
            image.setUploadedAt(LocalDateTime.now());
            image.setImageType("PROFILE_PIC");

            Profile profile = profileRepository.findById(profileId)
                    .orElseThrow(() -> new RuntimeException("Profile not found"));


            image.setProfile(profile);
            Image saved = imageRepository.save(image);


            return ResponseEntity.ok().body(saved);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }

    @PostMapping("/uploadBannerImage")
    public ResponseEntity<Image> uploadBannerImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam("profileId") Long profileId
    ) {
        try {
            System.out.println("Mottar opplasting av banner for profil: " + profileId);

            String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
            Path filepath = Paths.get("uploads", filename);
            Files.createDirectories(filepath.getParent());
            Files.write(filepath, file.getBytes());

            System.out.println("Fil lagret lokalt: " + filepath);

            Optional<Image> existingBannerImage = imageRepository.findFirstByProfileIdAndImageType(profileId, "BANNER");
            existingBannerImage.ifPresent(img -> System.out.println("Sletter eksisterende bannerbilde med id: " + img.getId()));
            existingBannerImage.ifPresent(imageRepository::delete);

            Image image = new Image();
            image.setUrl("/uploads/" + filename);
            image.setUploadedAt(LocalDateTime.now());
            image.setImageType("BANNER");

            Profile profile = profileRepository.findById(profileId)
                    .orElseThrow(() -> new RuntimeException("Profile not found"));

            System.out.println("Fant profil med id: " + profile.getId());

            image.setProfile(profile);
            Image saved = imageRepository.save(image);

            System.out.println("Nytt bannerbilde lagret med id: " + saved.getId());

            return ResponseEntity.ok().body(saved);
        } catch (IOException e) {
            e.printStackTrace();
            return ResponseEntity.internalServerError().build();
        } catch (Exception e) {
            e.printStackTrace();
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

