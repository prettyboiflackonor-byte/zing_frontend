package com.zingapp.backend.repository;

import com.zingapp.profile.model.profile;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProfileRepository extends JpaRepository<profile, Long> {
}