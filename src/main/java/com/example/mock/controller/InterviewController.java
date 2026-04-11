package com.example.mock.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mock.dto.InterviewSaveRequest;
import com.example.mock.dto.StartInterviewRequest;
import com.example.mock.entity.Interview;
import com.example.mock.service.InterviewService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/interview")
@RequiredArgsConstructor
public class InterviewController {

    private final InterviewService interviewService;

    @PostMapping("/start")
    public ResponseEntity<Interview> startInterview(@RequestBody StartInterviewRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(interviewService.startInterview(request));
    }

    @PostMapping("/save")
    public ResponseEntity<Map<String, Object>> saveInterview(@RequestBody InterviewSaveRequest request) {
        Interview interview = interviewService.saveInterview(request);
        return ResponseEntity.ok(Map.of(
                "message", "Interview video URL and AI feedback saved successfully",
                "interview", interview));
    }

    @GetMapping("/history/{userId}")
    public ResponseEntity<List<Interview>> getInterviewHistory(@PathVariable Long userId) {
        return ResponseEntity.ok(interviewService.getInterviewHistory(userId));
    }
}
