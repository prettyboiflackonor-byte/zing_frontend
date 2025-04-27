package com.zingapp.backend.service;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.model.Post;
import com.zingapp.backend.repository.PostRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;

    public PostServiceImpl(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public Post createPost(PostDTO dto) {
        Post post = new Post();
        post.setImageId(dto.getImageId());
        post.setCaption(dto.getCaption());
        post.setDate(dto.getDate());
        post.setUserId(dto.getUserId());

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
}
