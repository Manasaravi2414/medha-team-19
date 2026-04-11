package com.example.mock.dto;

import lombok.Data;

@Data
public class StartInterviewRequest {

    private Long userId;
    private String question;
}
