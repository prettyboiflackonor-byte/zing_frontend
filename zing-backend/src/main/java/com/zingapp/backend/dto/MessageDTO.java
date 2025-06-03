package com.zingapp.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Setter
@Getter
@Data
@NoArgsConstructor
@AllArgsConstructor
public class MessageDTO {

    // Setters
    // Getters
    @NotNull
    private Long conversationId;

    @NotBlank
    private String content;

    @NotNull
    private Long senderUserId;

    @NotNull
    private Long receiverUserId;

}