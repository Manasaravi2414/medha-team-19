package com.example.mock.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.mock.entity.Interview;

public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByUserIdOrderByCreatedAtDesc(Long userId);
}
