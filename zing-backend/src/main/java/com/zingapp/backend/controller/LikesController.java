package com.zingapp.backend.controller;

import com.example.feed_backend.model.Likes;
import com.example.feed_backend.service.LikesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/likes")
public class LikesController {

    @Autowired
    private LikesService likesService;

    @PostMapping
    public Likes likePost(@RequestBody Likes like) {
        return likesService.likePost(like);
    }

    @GetMapping("/post/{postId}")
    public List<Likes> getLikesByPost(@PathVariable Long postId) {
        return likesService.getLikesByPost(postId);
    }

    @DeleteMapping("/{id}")
    public void unlikePost(@PathVariable Long id) {
        likesService.unlikePost(id);
    }
}
