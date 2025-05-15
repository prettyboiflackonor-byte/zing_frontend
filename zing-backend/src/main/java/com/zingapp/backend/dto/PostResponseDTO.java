package com.zingapp.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
public class PostResponseDTO {
    private Long id;
    private String caption;
    private String imageId;
    private LocalDateTime date;
    private String firstName;
    private String lastName;
    private String profilePicUrl;
    private String imageUrl;
}
