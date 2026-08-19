package com.quizplatform.backend.dto;

import java.time.LocalDateTime;

public class StartAttemptResponse {

    private Long attemptId;
    private Long quizId;
    private String quizTitle;
    private Integer duration;
    private LocalDateTime startedAt;
    private LocalDateTime expiresAt;

    public StartAttemptResponse(
            Long attemptId,
            Long quizId,
            String quizTitle,
            Integer duration,
            LocalDateTime startedAt,
            LocalDateTime expiresAt
    ) {
        this.attemptId = attemptId;
        this.quizId = quizId;
        this.quizTitle = quizTitle;
        this.duration = duration;
        this.startedAt = startedAt;
        this.expiresAt = expiresAt;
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

    public Integer getDuration() {
        return duration;
    }

    public LocalDateTime getStartedAt() {
        return startedAt;
    }

    public LocalDateTime getExpiresAt() {
        return expiresAt;
    }
}