package com.zingapp.backend.dto;

import lombok.Getter;

@Getter
public class UserDTO {
    // Getters
    private Long id;
    private String firstName;
    private String lastName;
    private String email;
    private String gender;

    public UserDTO(Long id, String firstName, String lastName, String email, String gender) {
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.gender = gender;
    }

}
