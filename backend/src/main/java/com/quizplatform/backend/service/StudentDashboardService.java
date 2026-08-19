package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.StudentDashboardDTO;
import com.quizplatform.backend.entity.QuizAttempt;
import com.quizplatform.backend.repository.QuizAttemptRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentDashboardService {

    private final QuizAttemptRepository quizAttemptRepository;

    public StudentDashboardService(QuizAttemptRepository quizAttemptRepository) {
        this.quizAttemptRepository = quizAttemptRepository;
    }

    public StudentDashboardDTO getStudentDashboardStats(Long userId) {
        List<QuizAttempt> userAttempts = quizAttemptRepository.findByUserId(userId);

        long totalQuizzesAttempted = userAttempts.size();

        // Safe String comparison to completely bypass direct enum field resolution
        long totalPassed = userAttempts.stream()
                .filter(a -> a.getStatus() != null && "PASSED".equalsIgnoreCase(a.getStatus().name()))
                .count();

        long totalFailed = userAttempts.stream()
                .filter(a -> a.getStatus() != null && "FAILED".equalsIgnoreCase(a.getStatus().name()))
                .count();

        double averageScore = userAttempts.stream()
                .mapToDouble(a -> a.getScore() != null ? a.getScore() : 0.0)
                .average()
                .orElse(0.0);

        double highestScore = userAttempts.stream()
                .mapToDouble(a -> a.getScore() != null ? a.getScore() : 0.0)
                .max()
                .orElse(0.0);

        return new StudentDashboardDTO(
                totalQuizzesAttempted,
                totalPassed,
                totalFailed,
                Math.round(averageScore * 100.0) / 100.0,
                Math.round(highestScore * 100.0) / 100.0
        );
    }
}