package com.example.feed_backend.Controller;

import com.example.feed_backend.DTO.CommentDTO;
import com.example.feed_backend.model.Comments;
import com.example.feed_backend.model.Post;
import com.example.feed_backend.model.User;
import com.example.feed_backend.service.CommentsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/comments")
public class CommentsController {

    @Autowired
    private CommentsService commentsService;


    @PostMapping
    public CommentDTO addComment(@RequestBody CommentDTO dto) {
        Comments comment = new Comments();
        comment.setComment(dto.getComment());

        Post post = new Post();
        post.setId(dto.getPostId());
        comment.setPost(post);

        User user = new User();
        user.setId(dto.getUserId());
        comment.setUser(user);

        Comments saved = commentsService.addComment(comment);

        return new CommentDTO(saved.getId(), saved.getPost().getId(), saved.getUser().getId(), saved.getComment());
    }


    @GetMapping("/post/{postId}")
    public List<CommentDTO> getCommentsByPost(@PathVariable Long postId) {
        return commentsService.getCommentsByPost(postId)
                .stream()
                .map(c -> new CommentDTO(
                        c.getId(),
                        c.getPost().getId(),
                        c.getUser().getId(),
                        c.getComment()))
                .collect(Collectors.toList());
    }
    @DeleteMapping("/{id}")
    public void deleteComment(@PathVariable Long id) {
        commentsService.deleteComment(id);
    }
}
