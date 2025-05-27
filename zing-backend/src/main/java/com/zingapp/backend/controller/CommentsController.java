package com.zingapp.backend.controller;

import com.zingapp.backend.dto.CommentDTO;
import com.zingapp.backend.model.Comments;
import com.zingapp.backend.model.Post;
import com.zingapp.backend.model.User;
import com.zingapp.backend.service.CommentsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/comments")
public class CommentsController {

    @Autowired
    private CommentsService commentsService;

    @PostMapping
    public ResponseEntity<CommentDTO> addComment(@RequestBody CommentDTO dto) {
        Comments comment = new Comments();
        comment.setComment(dto.getComment());

        Post post = new Post();
        post.setId(dto.getPostId());
        comment.setPost(post);

        User user = new User();
        user.setId(dto.getUserId());
        comment.setUser(user);

        Comments saved = commentsService.addComment(comment);

        CommentDTO response = new CommentDTO(
                saved.getId(),
                saved.getPost().getId(),
                saved.getUser().getId(),
                saved.getComment(),
                saved.getUser().getFirstName(),
                saved.getUser().getLastName()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/post/{postId}")
    public ResponseEntity<List<CommentDTO>> getCommentsByPost(@PathVariable Long postId) {
        List<CommentDTO> comments = commentsService.getCommentsByPost(postId)
                .stream()
                .map(c -> new CommentDTO(
                        c.getId(),
                        c.getPost().getId(),
                        c.getUser().getId(),
                        c.getComment(),
                        c.getUser().getFirstName(),
                        c.getUser().getLastName()
                ))
                .collect(Collectors.toList());

        return ResponseEntity.ok(comments);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long id) {
        commentsService.deleteComment(id);
        return ResponseEntity.noContent().build();
    }
}
