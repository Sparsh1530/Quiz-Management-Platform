package com.quizplatform.backend.dto;

public class QuizResultResponse {

    private Long attemptId;
    private Integer totalQuestions;
    private Integer correctAnswers;
    private Integer incorrectAnswers;
    private Integer unanswered;
    private Double score;
    private Double percentage;
    private boolean passed;
    private Long timeTakenSeconds;

    public QuizResultResponse(
            Long attemptId,
            Integer totalQuestions,
            Integer correctAnswers,
            Integer incorrectAnswers,
            Integer unanswered,
            Double score,
            Double percentage,
            boolean passed,
            Long timeTakenSeconds
    ) {
        this.attemptId = attemptId;
        this.totalQuestions = totalQuestions;
        this.correctAnswers = correctAnswers;
        this.incorrectAnswers = incorrectAnswers;
        this.unanswered = unanswered;
        this.score = score;
        this.percentage = percentage;
        this.passed = passed;
        this.timeTakenSeconds = timeTakenSeconds;
    }

    public Long getAttemptId() {
        return attemptId;
    }

    public Integer getTotalQuestions() {
        return totalQuestions;
    }

    public Integer getCorrectAnswers() {
        return correctAnswers;
    }

    public Integer getIncorrectAnswers() {
        return incorrectAnswers;
    }

    public Integer getUnanswered() {
        return unanswered;
    }

    public Double getScore() {
        return score;
    }

    public Double getPercentage() {
        return percentage;
    }

    public boolean isPassed() {
        return passed;
    }

    public Long getTimeTakenSeconds() {
        return timeTakenSeconds;
    }
}