package com.example.mock.service;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.example.mock.dto.MentorFeedbackRequest;
import com.example.mock.entity.Feedback;
import com.example.mock.entity.Interview;
import com.example.mock.repository.FeedbackRepository;
import com.example.mock.repository.InterviewRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MentorService {

    private final InterviewRepository interviewRepository;
    private final FeedbackRepository feedbackRepository;

    public Feedback saveMentorFeedback(MentorFeedbackRequest request) {
        Interview interview = interviewRepository.findById(request.getInterviewId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Interview not found"));

        Feedback feedback = feedbackRepository.findByInterviewId(interview.getId()).orElse(new Feedback());
        feedback.setInterviewId(interview.getId());
        feedback.setConfidenceScore(request.getConfidenceScore());
        feedback.setCommunicationScore(request.getCommunicationScore());
        feedback.setTechnicalScore(request.getTechnicalScore());
        feedback.setSuggestion(request.getSuggestion());

        Feedback savedFeedback = feedbackRepository.save(feedback);

        if (request.getConfidenceScore() != null && request.getCommunicationScore() != null
                && request.getTechnicalScore() != null) {
            interview.setScore((request.getConfidenceScore() + request.getCommunicationScore()
                    + request.getTechnicalScore()) / 3.0);
            interviewRepository.save(interview);
        }

        return savedFeedback;
    }
}
