package com.zingapp.backend.controller;

import backendferdig.uploadbackendferdig.dto.postdto;
import backendferdig.uploadbackendferdig.model.post;
import backendferdig.uploadbackendferdig.service.postservice;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/posts")
@CrossOrigin(origins = "*")
public class PostController {

    private final postservice postService;

    public PostController(postservice postService) {
        this.postService = postService;
    }

    @PostMapping
    public ResponseEntity<post> createPost(@RequestBody postdto dto) {
        return ResponseEntity.ok(postService.createPost(dto));
    }

    @GetMapping
    public ResponseEntity<List<post>> getAllPosts() {
        return ResponseEntity.ok(postService.getAllPosts());
    }

    @GetMapping("/user/{userID}")
    public ResponseEntity<List<post>> getPostsByUserID(@PathVariable Long userID) {
        return ResponseEntity.ok(postService.getPostsByUserID(userID));
    }
}
