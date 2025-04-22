package com.zingapp.backend.service;

import com.example.feed_backend.model.Likes;
import com.example.feed_backend.repository.LikesRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class LikesService {

    @Autowired
    private LikesRepository likesRepository;

    public Likes likePost(Likes like) {
        if (!likesRepository.existsByPostAndUser(
                like.getPost(),
                like.getUser()
        )) {
            return likesRepository.save(like);
        }

        return like;
    }



    public List<Likes> getLikesByPost(Long postId) {
        return likesRepository.findByPostId(postId);
    }

    public void unlikePost(Long id) {
        likesRepository.deleteById(id);
    }
}
