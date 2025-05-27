package com.zingapp.backend.controller;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.model.Post;
import com.zingapp.backend.dto.PostResponseDTO;
import com.zingapp.backend.model.Profile;
import com.zingapp.backend.model.User;
import com.zingapp.backend.model.Image;
import com.zingapp.backend.repository.PostRepository;
import com.zingapp.backend.repository.ProfileRepository;
import com.zingapp.backend.repository.UserRepository;
import com.zingapp.backend.repository.ImageRepository;
import java.util.stream.Collectors;
import com.zingapp.backend.service.PostService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;


import java.util.List;


@RestController
@RequestMapping("/posts")
@CrossOrigin(origins = "*")


public class PostController {

    private final PostService postService;
    private final PostRepository postRepository;
    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;
    private final ImageRepository imageRepository;


    public PostController(PostService postService,
                          PostRepository postRepository,
                          UserRepository userRepository,
                          ProfileRepository profileRepository,
                          ImageRepository imageRepository) {
        this.postService = postService;
        this.postRepository = postRepository;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
        this.imageRepository = imageRepository;
    }
    @PostMapping
    public ResponseEntity<Post> createPost(@RequestBody PostDTO dto) {
        Post savedPost= postService.createPost(dto);
        return ResponseEntity.ok(savedPost);
    }

    @GetMapping("/post/details")
    public ResponseEntity<List<PostResponseDTO>> getAllPostDetails() {
        List<PostResponseDTO> posts = postService.getAllPosts();
        return ResponseEntity.ok(posts);
    }

    @GetMapping("/details/user/{userId}")
    public ResponseEntity<List<PostResponseDTO>> getUserPosts(@PathVariable Long userId) {
        List<PostResponseDTO> posts = postService.getPostsByUserID(userId);
        return ResponseEntity.ok(posts);
    }


    @GetMapping("/details")
    public List<PostResponseDTO> getAllPostsWithUserAndProfile() {
        List<Post> posts = postRepository.findAll();
        return posts.stream().map(post -> {
            User user = userRepository.findById(post.getUserId()).orElse(null);
            Profile profile = profileRepository.findById(post.getUserId()).orElse(null);


            return new PostResponseDTO(
                    post.getId(),
                    post.getCaption(),
                    post.getImage() != null ? post.getImage().getId() : null,
                    post.getDate(),
                    user != null ? user.getFirstName() : "Ukjent",
                    user != null ? user.getLastName() : "",
                    profile != null && profile.getProfileImage() != null ? profile.getProfileImage().getUrl() : null,
                    post.getImage() != null ? post.getImage().getUrl() : null
            );

        }).collect(Collectors.toList());
    }

}
