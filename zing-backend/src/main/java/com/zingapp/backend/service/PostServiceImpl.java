package com.zingapp.backend.service;

import com.zingapp.backend.dto.PostDTO;
import com.zingapp.backend.dto.PostResponseDTO;
import com.zingapp.backend.model.Post;
import com.zingapp.backend.repository.ImageRepository;
import com.zingapp.backend.repository.PostRepository;
import com.zingapp.backend.repository.ProfileRepository;
import com.zingapp.backend.repository.UserRepository;
import com.zingapp.backend.model.User;
import com.zingapp.backend.model.Profile;
import java.util.ArrayList;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class PostServiceImpl implements PostService {

    private final PostRepository postRepository;
    private final ImageRepository imageRepository;
    private final UserRepository userRepository;
    private final ProfileRepository profileRepository;

    public PostServiceImpl(PostRepository postRepository, ImageRepository imageRepository,
                           UserRepository userRepository, ProfileRepository profileRepository) {
        this.postRepository = postRepository;
        this.imageRepository = imageRepository;
        this.userRepository = userRepository;
        this.profileRepository = profileRepository;
    }

    @Override
    public Post createPost(PostDTO dto) {
        Post post = new Post();
        if (dto.getImageId() != null) {
            imageRepository.findById(dto.getImageId()).ifPresent(post::setImage);
        }
        post.setCaption(dto.getCaption());
        post.setUserId(dto.getUserId());
        post.setDate(LocalDateTime.now());

        if (dto.getImage() != null && !dto.getImage().isEmpty()) {
            String filename = saveImage(dto.getImage());
            post.setImageUrl("/uploads/" + filename);
        }

        return postRepository.save(post);
    }


    @Override
    public List<PostResponseDTO> getAllPosts() {
        List<Post> posts = postRepository.findAll();
        List<PostResponseDTO> result = new ArrayList<>();

        for (Post post : posts) {
            // Hent tilknyttet bruker og profil
            User user = userRepository.findById(post.getUserId()).orElse(null);
            Profile profile = profileRepository.findByUserId(post.getUserId()).orElse(null);

            // Ekstraheres med nullsjekk
            String firstName = user != null ? user.getFirstName() : "";
            String lastName = user != null ? user.getLastName() : "";

            String profilePicUrl = profile != null && profile.getProfileImage() != null
                    ? profile.getProfileImage().getUrl()
                    : "";

            Long imageId = post.getImage() != null ? post.getImage().getId() : null;
            String imageUrl = post.getImage() != null ? post.getImage().getUrl() : null;

            result.add(new PostResponseDTO(
                    post.getId(),
                    post.getCaption(),
                    imageId,
                    post.getDate(),
                    firstName,
                    lastName,
                    profilePicUrl,
                    imageUrl
            ));
        }

        return result;
    }



    @Override
    public List<PostResponseDTO> getPostsByUserID(Long userId) {
        List<Post> posts = postRepository.findByUserId(userId);
        List<PostResponseDTO> result = new ArrayList<>();

        // Hent bruker og profil én gang siden userId er lik for alle postene
        User user = userRepository.findById(userId).orElse(null);
        Profile profile = profileRepository.findByUserId(userId).orElse(null);

        String firstName = user != null ? user.getFirstName() : "";
        String lastName = user != null ? user.getLastName() : "";

        String profilePicUrl = profile != null && profile.getProfileImage() != null
                ? profile.getProfileImage().getUrl()
                : "";

        for (Post post : posts) {
            Long imageId = post.getImage() != null ? post.getImage().getId() : null;
            String imageUrl = post.getImage() != null ? post.getImage().getUrl() : null;

            result.add(new PostResponseDTO(
                    post.getId(),
                    post.getCaption(),
                    imageId,
                    post.getDate(),
                    firstName,
                    lastName,
                    profilePicUrl,
                    imageUrl
            ));
        }

        return result;
    }
}
