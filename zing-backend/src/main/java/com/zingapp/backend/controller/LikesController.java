package com.example.feed_backend.Controller;

import com.example.feed_backend.DTO.LikeDTO;
import com.example.feed_backend.model.Likes;
import com.example.feed_backend.model.Post;
import com.example.feed_backend.model.User;
import com.example.feed_backend.service.LikesService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/likes")
public class LikesController {

    @Autowired
    private LikesService likesService;

    @PostMapping
    public LikeDTO likePost(@RequestBody LikeDTO dto) {
        Likes like = new Likes();

        Post post = new Post();
        post.setId(dto.getPostId());
        like.setPost(post);

        User user = new User();
        user.setId(dto.getUserId());
        like.setUser(user);

        Likes saved = likesService.likePost(like);

        return new LikeDTO(
                saved.getId(),
                saved.getPost().getId(),
                saved.getUser().getId()
        );
    }

    @GetMapping("/post/{postId}")
    public List<LikeDTO> getLikesByPost(@PathVariable Long postId) {
        return likesService.getLikesByPost(postId)
                .stream()
                .map(like -> new LikeDTO(
                        like.getId(),
                        like.getPost().getId(),
                        like.getUser().getId()
                ))
                .collect(Collectors.toList());
    }

    @DeleteMapping("/{id}")
    public void unlikePost(@PathVariable Long id) {
        likesService.unlikePost(id);
    }
}
