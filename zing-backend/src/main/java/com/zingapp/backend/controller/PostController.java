package com.zingapp.backend.controller;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.model.Post;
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

    public PostController(PostService postService) {
        this.postService = postService;
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<Post> createPost(
            @RequestPart("caption") String caption,
            @RequestPart("userId") Long userId,
            @RequestPart(value = "image", required = false) MultipartFile image
    ) {
        PostDTO dto = new PostDTO();
        dto.setCaption(caption);
        dto.setUserId(userId);
        dto.setImage(image);

        return ResponseEntity.ok(postService.createPost(dto));
    }

    @GetMapping
    public ResponseEntity<List<Post>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @GetMapping("/user/{userID}")
    public ResponseEntity<List<Post>> getPostsByUserID(@PathVariable Long userID) {
        return ResponseEntity.ok(postService.getPostsByUserID(userID));
    }
}
