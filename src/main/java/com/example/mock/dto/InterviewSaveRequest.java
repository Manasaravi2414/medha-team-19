package com.example.mock.dto;

import lombok.Data;

@Data
public class InterviewSaveRequest {

    private Long interviewId;
    private String videoUrl;
    private Double confidenceScore;
    private Double communicationScore;
    private Double technicalScore;
    private String suggestion;
}
