package com.quizplatform.backend.dto;

import com.quizplatform.backend.entity.Difficulty;
import com.quizplatform.backend.entity.QuizStatus;

import java.time.LocalDateTime;

public class QuizResponse {

    private Long id;
    private String title;
    private String description;

    private Long categoryId;
    private String categoryName;

    private Difficulty difficulty;
    private Integer duration;
    private Double passingScore;
    private Integer maxAttempts;
    private QuizStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public QuizResponse(
            Long id,
            String title,
            String description,
            Long categoryId,
            String categoryName,
            Difficulty difficulty,
            Integer duration,
            Double passingScore,
            Integer maxAttempts,
            QuizStatus status,
            LocalDateTime createdAt,
            LocalDateTime updatedAt
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.categoryId = categoryId;
        this.categoryName = categoryName;
        this.difficulty = difficulty;
        this.duration = duration;
        this.passingScore = passingScore;
        this.maxAttempts = maxAttempts;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Long getCategoryId() {
        return categoryId;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public Integer getDuration() {
        return duration;
    }

    public Double getPassingScore() {
        return passingScore;
    }

    public Integer getMaxAttempts() {
        return maxAttempts;
    }

    public QuizStatus getStatus() {
        return status;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}