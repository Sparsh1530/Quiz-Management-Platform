package com.quizplatform.backend.repository;

import com.quizplatform.backend.entity.AttemptStatus;
import com.quizplatform.backend.entity.QuizAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface QuizAttemptRepository
                extends JpaRepository<QuizAttempt, Long> {

        List<QuizAttempt> findByUserId(Long userId);

        List<QuizAttempt> findByUserIdAndQuizId(
                        Long userId,
                        Long quizId);

        Optional<QuizAttempt> findByIdAndUserId(
                        Long id,
                        Long userId);

        Optional<QuizAttempt> findByUserIdAndQuizIdAndStatus(
                        Long userId,
                        Long quizId,
                        AttemptStatus status);

        long countByUserIdAndQuizId(
                        Long userId,
                        Long quizId);

        // Added methods for analytics
        long countByStatus(AttemptStatus status);

        long countByStatusAndPassed(AttemptStatus status, Boolean passed);

        @Query("SELECT AVG(a.score) FROM QuizAttempt a")
        Double getAverageScore();
}