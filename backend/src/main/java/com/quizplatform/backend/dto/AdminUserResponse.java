package com.quizplatform.backend.dto;

import java.time.LocalDateTime;

public class AdminUserResponse {

    private Long id;
    private String name;
    private String email;
    private boolean active;
    private LocalDateTime createdAt;

    private long quizzesAttempted;
    private double averageScore;
    private double highestScore;

    public AdminUserResponse(
            Long id,
            String name,
            String email,
            boolean active,
            LocalDateTime createdAt,
            long quizzesAttempted,
            double averageScore,
            double highestScore
    ) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.active = active;
        this.createdAt = createdAt;
        this.quizzesAttempted = quizzesAttempted;
        this.averageScore = averageScore;
        this.highestScore = highestScore;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public boolean isActive() {
        return active;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public long getQuizzesAttempted() {
        return quizzesAttempted;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public double getHighestScore() {
        return highestScore;
    }
}