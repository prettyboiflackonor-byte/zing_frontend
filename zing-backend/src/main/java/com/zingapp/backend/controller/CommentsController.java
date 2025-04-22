package com.zingapp.backend.controller;

import com.example.feed_backend.model.Comments;
import com.example.feed_backend.service.CommentsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/comments")
public class CommentsController {

    @Autowired
    private CommentsService commentsService;

    @PostMapping
    public Comments addComment(@RequestBody Comments comment) {
        return commentsService.addComment(comment);
    }

    @GetMapping("/post/{postId}")
    public List<Comments> getCommentsByPost(@PathVariable Long postId) {
        return commentsService.getCommentsByPost(postId);
    }

    @DeleteMapping("/{id}")
    public void deleteComment(@PathVariable Long id) {
        commentsService.deleteComment(id);
    }
}
