package com.quizplatform.backend.dto;

import java.util.List;

public class StudentDashboardResponse {

    private long totalAttempts;
    private long completedAttempts;
    private long passedAttempts;
    private long failedAttempts;
    private double averagePercentage;
    private double highestScore;
    private long totalQuestionsAnswered;

    private List<AttemptHistoryResponse> recentAttempts;

    public StudentDashboardResponse(
            long totalAttempts,
            long completedAttempts,
            long passedAttempts,
            long failedAttempts,
            double averagePercentage,
            double highestScore,
            long totalQuestionsAnswered,
            List<AttemptHistoryResponse> recentAttempts
    ) {
        this.totalAttempts = totalAttempts;
        this.completedAttempts = completedAttempts;
        this.passedAttempts = passedAttempts;
        this.failedAttempts = failedAttempts;
        this.averagePercentage = averagePercentage;
        this.highestScore = highestScore;
        this.totalQuestionsAnswered = totalQuestionsAnswered;
        this.recentAttempts = recentAttempts;
    }

    public long getTotalAttempts() {
        return totalAttempts;
    }

    public long getCompletedAttempts() {
        return completedAttempts;
    }

    public long getPassedAttempts() {
        return passedAttempts;
    }

    public long getFailedAttempts() {
        return failedAttempts;
    }

    public double getAveragePercentage() {
        return averagePercentage;
    }

    public double getHighestScore() {
        return highestScore;
    }

    public long getTotalQuestionsAnswered() {
        return totalQuestionsAnswered;
    }

    public List<AttemptHistoryResponse> getRecentAttempts() {
        return recentAttempts;
    }
}