package com.quizplatform.backend.dto;

public class AdminDashboardResponse {

    private long totalUsers;
    private long totalQuizzes;
    private long publishedQuizzes;
    private long draftQuizzes;
    private long totalQuestions;
    private long totalAttempts;
    private long completedAttempts;
    private long passedAttempts;
    private long failedAttempts;
    private double averageScore;

    public AdminDashboardResponse(
            long totalUsers,
            long totalQuizzes,
            long publishedQuizzes,
            long draftQuizzes,
            long totalQuestions,
            long totalAttempts,
            long completedAttempts,
            long passedAttempts,
            long failedAttempts,
            double averageScore
    ) {
        this.totalUsers = totalUsers;
        this.totalQuizzes = totalQuizzes;
        this.publishedQuizzes = publishedQuizzes;
        this.draftQuizzes = draftQuizzes;
        this.totalQuestions = totalQuestions;
        this.totalAttempts = totalAttempts;
        this.completedAttempts = completedAttempts;
        this.passedAttempts = passedAttempts;
        this.failedAttempts = failedAttempts;
        this.averageScore = averageScore;
    }

    public long getTotalUsers() {
        return totalUsers;
    }

    public long getTotalQuizzes() {
        return totalQuizzes;
    }

    public long getPublishedQuizzes() {
        return publishedQuizzes;
    }

    public long getDraftQuizzes() {
        return draftQuizzes;
    }

    public long getTotalQuestions() {
        return totalQuestions;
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

    public double getAverageScore() {
        return averageScore;
    }
}