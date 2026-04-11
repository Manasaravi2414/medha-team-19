package com.example.mock.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.mock.dto.InterviewSaveRequest;
import com.example.mock.dto.StartInterviewRequest;
import com.example.mock.entity.Feedback;
import com.example.mock.entity.Interview;
import com.example.mock.repository.FeedbackRepository;
import com.example.mock.repository.InterviewRepository;
import com.example.mock.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;

    public Interview startInterview(StartInterviewRequest request) {
        userRepository.findById(request.getUserId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));

        Interview interview = new Interview();
        interview.setUserId(request.getUserId());
        interview.setQuestion(request.getQuestion());

        return interviewRepository.save(interview);
    }

    public Interview saveInterview(InterviewSaveRequest request) {
        Interview interview = interviewRepository.findById(request.getInterviewId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Interview not found"));

        interview.setVideoUrl(request.getVideoUrl());
        interview.setScore(calculateAverageScore(request.getConfidenceScore(), request.getCommunicationScore(),
                request.getTechnicalScore()));
        Interview savedInterview = interviewRepository.save(interview);

        Feedback feedback = feedbackRepository.findByInterviewId(request.getInterviewId()).orElse(new Feedback());
        feedback.setInterviewId(request.getInterviewId());
        feedback.setConfidenceScore(request.getConfidenceScore());
        feedback.setCommunicationScore(request.getCommunicationScore());
        feedback.setTechnicalScore(request.getTechnicalScore());
        feedback.setSuggestion(request.getSuggestion());
        feedbackRepository.save(feedback);

        return savedInterview;
    }

    public List<Interview> getInterviewHistory(Long userId) {
        userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        return interviewRepository.findByUserIdOrderByCreatedAtDesc(userId);
    }

    private Double calculateAverageScore(Double confidenceScore, Double communicationScore, Double technicalScore) {
        if (confidenceScore == null || communicationScore == null || technicalScore == null) {
            return null;
        }
        return (confidenceScore + communicationScore + technicalScore) / 3.0;
    }
}
