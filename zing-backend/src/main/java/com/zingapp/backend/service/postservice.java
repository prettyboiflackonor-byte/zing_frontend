package com.zingapp.backend.service;

import backendferdig.uploadbackendferdig.dto.postdto;
import backendferdig.uploadbackendferdig.model.post;

import java.util.List;

public interface postservice {
    post createPost(postdto dto);
    List<post> getAllPosts();
    List<post> getPostsByUserID(Long userID);
}
