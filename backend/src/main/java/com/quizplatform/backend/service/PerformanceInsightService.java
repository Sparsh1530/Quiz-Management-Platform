package com.quizplatform.backend.service;

import com.quizplatform.backend.dto.PerformanceInsightResponse;
import com.quizplatform.backend.dto.TopicPerformanceResponse;
import com.quizplatform.backend.entity.StudentAnswer;
import com.quizplatform.backend.repository.StudentAnswerRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@SuppressWarnings("null")
public class PerformanceInsightService {

    private final StudentAnswerRepository studentAnswerRepository;

    public PerformanceInsightService(
            StudentAnswerRepository studentAnswerRepository) {

        this.studentAnswerRepository = studentAnswerRepository;
    }

    public PerformanceInsightResponse getPerformanceInsight(Long attemptId) {

        List<StudentAnswer> answers =
                studentAnswerRepository.findByAttemptId(attemptId);

        if (answers == null || answers.isEmpty()) {

            return new PerformanceInsightResponse(
                    0.0,
                    "NO_DATA",
                    "N/A",
                    "N/A",
                    "Complete a quiz to generate your performance insights.",
                    new ArrayList<>()
            );
        }

        /*
         * Group answers by quiz title.
         *
         * Your current Question entity provides:
         * StudentAnswer -> Question -> Quiz
         */
        Map<String, List<StudentAnswer>> groupedAnswers =
                new LinkedHashMap<>();

        for (StudentAnswer answer : answers) {

            if (answer.getQuestion() == null) {
                continue;
            }

            if (answer.getQuestion().getQuiz() == null) {
                continue;
            }

            String quizTitle =
                    answer.getQuestion()
                            .getQuiz()
                            .getTitle();

            if (quizTitle == null || quizTitle.isBlank()) {
                quizTitle = "Unknown Quiz";
            }

            groupedAnswers
                    .computeIfAbsent(
                            quizTitle,
                            key -> new ArrayList<>()
                    )
                    .add(answer);
        }

        List<TopicPerformanceResponse> topics =
                new ArrayList<>();

        int totalQuestions = 0;
        int totalCorrectAnswers = 0;

        for (Map.Entry<String, List<StudentAnswer>> entry
                : groupedAnswers.entrySet()) {

            String topic = entry.getKey();

            List<StudentAnswer> topicAnswers =
                    entry.getValue();

            int total =
                    topicAnswers.size();

            int correct =
                    (int) topicAnswers.stream()
                            .filter(StudentAnswer::isCorrect)
                            .count();

            double accuracy =
                    total == 0
                            ? 0.0
                            : ((double) correct / total) * 100.0;

            String level =
                    determineLevel(accuracy);

            String recommendation =
                    generateRecommendation(
                            accuracy
                    );

            topics.add(
                    new TopicPerformanceResponse(
                            topic,
                            total,
                            correct,
                            round(accuracy),
                            level,
                            recommendation
                    )
            );

            totalQuestions += total;
            totalCorrectAnswers += correct;
        }

        double overallAccuracy =
                totalQuestions == 0
                        ? 0.0
                        : ((double) totalCorrectAnswers
                        / totalQuestions) * 100.0;

        String overallLevel =
                determineLevel(overallAccuracy);

        String strongestTopic =
                topics.stream()
                        .max(
                                Comparator.comparingDouble(
                                        TopicPerformanceResponse
                                                ::getAccuracy
                                )
                        )
                        .map(
                                TopicPerformanceResponse
                                        ::getTopic
                        )
                        .orElse("N/A");

        String weakestTopic =
                topics.stream()
                        .min(
                                Comparator.comparingDouble(
                                        TopicPerformanceResponse
                                                ::getAccuracy
                                )
                        )
                        .map(
                                TopicPerformanceResponse
                                        ::getTopic
                        )
                        .orElse("N/A");

        String focusMessage =
                generateFocusMessage(
                        overallAccuracy,
                        weakestTopic
                );

        return new PerformanceInsightResponse(
                round(overallAccuracy),
                overallLevel,
                strongestTopic,
                weakestTopic,
                focusMessage,
                topics
        );
    }

    private String determineLevel(double accuracy) {

        if (accuracy >= 80) {
            return "STRONG";
        }

        if (accuracy >= 60) {
            return "GOOD";
        }

        if (accuracy >= 40) {
            return "NEEDS_PRACTICE";
        }

        return "WEAK";
    }

    private String generateRecommendation(double accuracy) {

        if (accuracy >= 80) {
            return "Excellent performance. Try more challenging questions.";
        }

        if (accuracy >= 60) {
            return "Good performance. Continue practicing to improve accuracy.";
        }

        if (accuracy >= 40) {
            return "Review this area and practice more questions.";
        }

        return "This area needs attention. Start with basic concepts and practice questions.";
    }

    private String generateFocusMessage(
            double overallAccuracy,
            String weakestTopic) {

        if (overallAccuracy >= 80) {

            return "Excellent overall performance. Keep challenging yourself.";
        }

        if (overallAccuracy >= 60) {

            return "Good progress. Focus on " +
                    weakestTopic +
                    " to improve your overall score.";
        }

        if (overallAccuracy >= 40) {

            return "You are making progress. Your next focus should be " +
                    weakestTopic +
                    ".";
        }

        return "Let's strengthen your fundamentals. Start with " +
                weakestTopic +
                ".";
    }

    private double round(double value) {

        return Math.round(value * 100.0) / 100.0;
    }
}