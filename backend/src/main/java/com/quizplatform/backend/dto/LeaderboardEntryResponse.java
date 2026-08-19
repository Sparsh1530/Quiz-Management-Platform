package com.quizplatform.backend.dto;

public class LeaderboardEntryResponse {

    private Long userId;
    private String name;
    private double averagePercentage;
    private long completedQuizzes;

    public LeaderboardEntryResponse(
            Long userId,
            String name,
            double averagePercentage,
            long completedQuizzes
    ) {
        this.userId = userId;
        this.name = name;
        this.averagePercentage = averagePercentage;
        this.completedQuizzes = completedQuizzes;
    }

    public Long getUserId() {
        return userId;
    }

    public String getName() {
        return name;
    }

    public double getAveragePercentage() {
        return averagePercentage;
    }

    public long getCompletedQuizzes() {
        return completedQuizzes;
    }
}