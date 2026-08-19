package com.quizplatform.backend.dto;

import com.quizplatform.backend.entity.AttemptStatus;

import java.time.LocalDateTime;

public class AttemptHistoryResponse {

    private Long attemptId;
    private Long quizId;
    private String quizTitle;
    private AttemptStatus status;
    private Double score;
    private Double percentage;
    private Boolean passed;
    private LocalDateTime startedAt;
    private LocalDateTime submittedAt;

    public AttemptHistoryResponse(
            Long attemptId,
            Long quizId,
            String quizTitle,
            AttemptStatus status,
            Double score,
            Double percentage,
            Boolean passed,
            LocalDateTime startedAt,
            LocalDateTime submittedAt
    ) {
        this.attemptId = attemptId;
        this.quizId = quizId;
        this.quizTitle = quizTitle;
        this.status = status;
        this.score = score;
        this.percentage = percentage;
        this.passed = passed;
        this.startedAt = startedAt;
        this.submittedAt = submittedAt;
    }

    public Long getAttemptId() {
        return attemptId;
    }

    public Long getQuizId() {
        return quizId;
    }

    public String getQuizTitle() {
        return quizTitle;
    }

    public AttemptStatus getStatus() {
        return status;
    }

    public Double getScore() {
        return score;
    }

    public Double getPercentage() {
        return percentage;
    }

    public Boolean getPassed() {
        return passed;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public LocalDateTime getSubmittedAt() {
        return submittedAt;
    }
}