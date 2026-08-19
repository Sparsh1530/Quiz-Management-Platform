package com.quizplatform.backend.dto;

import java.util.Map;

public class AdminAnalyticsDTO {

    private long totalStudents;
    private long totalQuizzes;
    private long publishedQuizzes;
    private long draftQuizzes;
    private long totalQuestions;
    private long totalAttempts;
    private double averageScore;
    private long passedAttempts;
    private long failedAttempts;
    private Map<String, Long> categoryWiseQuizzes;

    // Default Constructor
    public AdminAnalyticsDTO() {
    }

    // Parameterized Constructor
    public AdminAnalyticsDTO(long totalStudents, long totalQuizzes, long publishedQuizzes,
                             long draftQuizzes, long totalQuestions, long totalAttempts,
                             double averageScore, long passedAttempts, long failedAttempts,
                             Map<String, Long> categoryWiseQuizzes) {
        this.totalStudents = totalStudents;
        this.totalQuizzes = totalQuizzes;
        this.publishedQuizzes = publishedQuizzes;
        this.draftQuizzes = draftQuizzes;
        this.totalQuestions = totalQuestions;
        this.totalAttempts = totalAttempts;
        this.averageScore = averageScore;
        this.passedAttempts = passedAttempts;
        this.failedAttempts = failedAttempts;
        this.categoryWiseQuizzes = categoryWiseQuizzes;
    }

    // Getters and Setters
    public long getTotalStudents() {
        return totalStudents;
    }

    public void setTotalStudents(long totalStudents) {
        this.totalStudents = totalStudents;
    }

    public long getTotalQuizzes() {
        return totalQuizzes;
    }

    public void setTotalQuizzes(long totalQuizzes) {
        this.totalQuizzes = totalQuizzes;
    }

    public long getPublishedQuizzes() {
        return publishedQuizzes;
    }

    public void setPublishedQuizzes(long publishedQuizzes) {
        this.publishedQuizzes = publishedQuizzes;
    }

    public long getDraftQuizzes() {
        return draftQuizzes;
    }

    public void setDraftQuizzes(long draftQuizzes) {
        this.draftQuizzes = draftQuizzes;
    }

    public long getTotalQuestions() {
        return totalQuestions;
    }

    public void setTotalQuestions(long totalQuestions) {
        this.totalQuestions = totalQuestions;
    }

    public long getTotalAttempts() {
        return totalAttempts;
    }

    public void setTotalAttempts(long totalAttempts) {
        this.totalAttempts = totalAttempts;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public long getPassedAttempts() {
        return passedAttempts;
    }

    public void setPassedAttempts(long passedAttempts) {
        this.passedAttempts = passedAttempts;
    }

    public long getFailedAttempts() {
        return failedAttempts;
    }

    public void setFailedAttempts(long failedAttempts) {
        this.failedAttempts = failedAttempts;
    }

    public Map<String, Long> getCategoryWiseQuizzes() {
        return categoryWiseQuizzes;
    }

    public void setCategoryWiseQuizzes(Map<String, Long> categoryWiseQuizzes) {
        this.categoryWiseQuizzes = categoryWiseQuizzes;
    }
}