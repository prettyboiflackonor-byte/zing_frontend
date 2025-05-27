package com.zingapp.backend.service;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.model.Post;
import com.zingapp.backend.repository.PostRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;

    public PostServiceImpl(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public Post createPost(PostDTO dto) {
        Post post = new Post();
        post.setCaption(dto.getCaption());
        post.setUserId(dto.getUserId());
        post.setDate(LocalDateTime.now());

        if (dto.getImage() != null && !dto.getImage().isEmpty()) {
            String filename = saveImage(dto.getImage());
            post.setImageUrl("/uploads/" + filename);
        }

        return postRepository.save(post);
    }

    @Override
    public List<Post> getAllPosts() {
        return postRepository.findAll();
    }

    @Override
    public List<Post> getPostsByUserID(Long userID) {
        return postRepository.findByUserId(userID);
    }

    private String saveImage(MultipartFile image) {
        String filename = UUID.randomUUID() + "_" + image.getOriginalFilename();
        Path path = Paths.get("uploads", filename);
        try {
            Files.createDirectories(path.getParent());
            image.transferTo(path.toFile());
        } catch (IOException e) {
            throw new RuntimeException("Kunne ikke lagre bildet", e);
        }
        return filename;
    }
}
