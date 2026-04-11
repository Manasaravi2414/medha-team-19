package com.example.mock.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mock.dto.MentorFeedbackRequest;
import com.example.mock.entity.Feedback;
import com.example.mock.service.MentorService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/mentor")
@RequiredArgsConstructor
public class MentorController {

    private final MentorService mentorService;

    @PostMapping("/feedback")
    public ResponseEntity<Feedback> saveMentorFeedback(@RequestBody MentorFeedbackRequest request) {
        return ResponseEntity.ok(mentorService.saveMentorFeedback(request));
    }
}
