package com.quizplatform.backend.dto;

import com.quizplatform.backend.entity.AttemptStatus;

import java.time.LocalDateTime;

public class AdminAttemptResponse {

    private Long attemptId;

    private Long studentId;
    private String studentName;
    private String studentEmail;

    private Long quizId;
    private String quizTitle;

    private AttemptStatus status;

    private Double score;
    private Double percentage;
    private Boolean passed;

    private LocalDateTime startedAt;
    private LocalDateTime submittedAt;

    public AdminAttemptResponse(
            Long attemptId,
            Long studentId,
            String studentName,
            String studentEmail,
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
        this.studentId = studentId;
        this.studentName = studentName;
        this.studentEmail = studentEmail;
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

    public Long getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public String getStudentEmail() {
        return studentEmail;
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