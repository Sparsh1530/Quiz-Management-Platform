package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.AdminAnalyticsDTO;
import com.quizplatform.backend.entity.AttemptStatus;
import com.quizplatform.backend.entity.QuizStatus;
import com.quizplatform.backend.repository.*;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class AdminAnalyticsService {

    private final UserRepository userRepository;
    private final QuizRepository quizRepository;
    private final QuestionRepository questionRepository;
    private final QuizAttemptRepository quizAttemptRepository;
    private final CategoryRepository categoryRepository;

    public AdminAnalyticsService(UserRepository userRepository,
            QuizRepository quizRepository,
            QuestionRepository questionRepository,
            QuizAttemptRepository quizAttemptRepository,
            CategoryRepository categoryRepository) {
        this.userRepository = userRepository;
        this.quizRepository = quizRepository;
        this.questionRepository = questionRepository;
        this.quizAttemptRepository = quizAttemptRepository;
        this.categoryRepository = categoryRepository;
    }

    public AdminAnalyticsDTO getAdminAnalytics() {
        long totalStudents = userRepository.countByRole("STUDENT");
        long totalQuizzes = quizRepository.count();

        long publishedQuizzes = quizRepository.countByStatus(QuizStatus.PUBLISHED);
        long draftQuizzes = quizRepository.countByStatus(QuizStatus.DRAFT);

        long totalQuestions = questionRepository.count();
        long totalAttempts = quizAttemptRepository.count();

        Double avgScore = quizAttemptRepository.getAverageScore();
        double averageScore = (avgScore != null) ? avgScore : 0.0;

        long passedAttempts = quizAttemptRepository.countByStatusAndPassed(AttemptStatus.SUBMITTED, Boolean.TRUE);
        long failedAttempts = quizAttemptRepository.countByStatusAndPassed(AttemptStatus.SUBMITTED, Boolean.FALSE);

        Map<String, Long> categoryWiseQuizzes = new HashMap<>();
        categoryRepository.findAll().forEach(category -> {
            long count = quizRepository.countByCategoryId(category.getId());
            categoryWiseQuizzes.put(category.getName(), count);
        });

        return new AdminAnalyticsDTO(
                totalStudents,
                totalQuizzes,
                publishedQuizzes,
                draftQuizzes,
                totalQuestions,
                totalAttempts,
                averageScore,
                passedAttempts,
                failedAttempts,
                categoryWiseQuizzes);
    }
}