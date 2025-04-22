package com.zingapp.backend.repository;

import backendferdig.uploadbackendferdig.model.post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PostRepository extends JpaRepository<post, Long> {
    List<post> findByUserid(Long userid);
}
