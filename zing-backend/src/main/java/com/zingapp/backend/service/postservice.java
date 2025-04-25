package com.zingapp.backend.service;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.model.Post;

import java.util.List;

public interface PostService {
    Post createPost(PostDTO dto);
    List<Post> getAllPosts();
    List<Post> getPostsByUserID(Long userID);
}
