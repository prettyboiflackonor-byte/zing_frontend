package com.zingapp.backend.repository;

import com.example.feed_backend.model.Likes;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.feed_backend.model.Post;
import com.example.feed_backend.model.User; // Also make sure this one is there


import java.util.List;

@Repository
public interface LikesRepository extends JpaRepository<Likes, Long> {
    List<Likes> findByPostId(Long postId);
    boolean existsByPostAndUser(Post post, User user);

}
