package com.zingapp.backend.service;

import backendferdig.uploadbackendferdig.dto.postdto;
import backendferdig.uploadbackendferdig.model.post;
import backendferdig.uploadbackendferdig.repository.postrepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class postserviceimpl implements postservice {

    private final postrepository postRepository;

    public postserviceimpl(postrepository postRepository) {
        this.postRepository = postRepository;
    }

    @Override
    public post createPost(postdto dto) {
        post p = new post();
        p.setImageid(dto.getImageid());
        p.setCaption(dto.getCaption());
        p.setDate(dto.getDate());
        p.setUserid(dto.getUserid());

        return postRepository.save(p);
    }

    @Override
    public List<post> getAllPosts() {
        return postRepository.findAll();
    }

    @Override
    public List<post> getPostsByUserID(Long userID) {
        return postRepository.findByUserid(userID);
    }
}
