package com.zingapp.backend.controller;

import com.zingapp.backend.model.Image;
import com.zingapp.backend.repository.ImageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.UUID;

@RestController
@RequestMapping("/images")
@CrossOrigin(origins = "*")
public class ImageController {

    private final ImageRepository imageRepository;

    public ImageController(ImageRepository imageRepository) {
        this.imageRepository = imageRepository;
    }

    @PostMapping("/upload")
    public ResponseEntity<Image> uploadImage(@RequestParam("file") MultipartFile file) {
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

            Image saved = imageRepository.save(image);
            return ResponseEntity.ok(saved);

        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}

