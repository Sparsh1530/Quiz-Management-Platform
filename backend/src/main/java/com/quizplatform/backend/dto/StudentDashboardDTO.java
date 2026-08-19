package com.quizplatform.backend.dto;

public class StudentDashboardDTO {

    private long totalQuizzesAttempted;
    private long totalPassed;
    private long totalFailed;
    private double averageScore;
    private double highestScore;

    public StudentDashboardDTO() {
    }

    public StudentDashboardDTO(long totalQuizzesAttempted, long totalPassed, long totalFailed,
                               double averageScore, double highestScore) {
        this.totalQuizzesAttempted = totalQuizzesAttempted;
        this.totalPassed = totalPassed;
        this.totalFailed = totalFailed;
        this.averageScore = averageScore;
        this.highestScore = highestScore;
    }

    public long getTotalQuizzesAttempted() {
        return totalQuizzesAttempted;
    }

    public void setTotalQuizzesAttempted(long totalQuizzesAttempted) {
        this.totalQuizzesAttempted = totalQuizzesAttempted;
    }

    public long getTotalPassed() {
        return totalPassed;
    }

    public void setTotalPassed(long totalPassed) {
        this.totalPassed = totalPassed;
    }

    public long getTotalFailed() {
        return totalFailed;
    }

    public void setTotalFailed(long totalFailed) {
        this.totalFailed = totalFailed;
    }

    public double getAverageScore() {
        return averageScore;
    }

    public void setAverageScore(double averageScore) {
        this.averageScore = averageScore;
    }

    public double getHighestScore() {
        return highestScore;
    }

    public void setHighestScore(double highestScore) {
        this.highestScore = highestScore;
    }
}