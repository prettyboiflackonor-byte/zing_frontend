package com.zingapp.backend.repository;

import com.zingapp.backend.model.Post;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public interface PostRepository extends JpaRepository<Post, Long> {

    // Hent alle poster fra en spesifikk bruker
    List<Post> findByUserId(Long userId);
}


