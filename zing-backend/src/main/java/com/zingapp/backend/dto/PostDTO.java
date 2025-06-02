package com.zingapp.backend.dto;

import lombok.*;

import java.time.LocalDateTime;

@Setter
@Getter
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PostDTO {
    private Long id;
    private Long imageId;
    private String caption;
    private LocalDateTime date;
    private Long userId;
    private Long profileId;
    private String imageUrl;

}
