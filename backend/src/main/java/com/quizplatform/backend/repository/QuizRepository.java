package com.quizplatform.backend.repository;

import com.quizplatform.backend.entity.Difficulty;
import com.quizplatform.backend.entity.Quiz;
import com.quizplatform.backend.entity.QuizStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizRepository extends JpaRepository<Quiz, Long> {

    List<Quiz> findByCategoryId(Long categoryId);

    List<Quiz> findByStatus(QuizStatus status);

    List<Quiz> findByCategoryIdAndStatus(Long categoryId, QuizStatus status);

    List<Quiz> findByStatusAndTitleContainingIgnoreCase(
            QuizStatus status,
            String title
    );

    List<Quiz> findByStatusAndCategoryId(
            QuizStatus status,
            Long categoryId
    );

    List<Quiz> findByStatusAndDifficulty(
            QuizStatus status,
            Difficulty difficulty
    );

    // Add these two count methods:
    long countByStatus(QuizStatus status);

    long countByCategoryId(Long categoryId);
}