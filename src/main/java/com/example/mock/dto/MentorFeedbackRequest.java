package com.example.mock.dto;

import lombok.Data;

@Data
public class MentorFeedbackRequest {

    private Long interviewId;
    private Double confidenceScore;
    private Double communicationScore;
    private Double technicalScore;
    private String suggestion;
}
