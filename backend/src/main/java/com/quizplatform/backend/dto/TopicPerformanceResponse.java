package com.quizplatform.backend.dto;

public class TopicPerformanceResponse {

    private String topic;
    private int totalQuestions;
    private int correctAnswers;
    private double accuracy;
    private String level;
    private String recommendation;

    public TopicPerformanceResponse(
            String topic,
            int totalQuestions,
            int correctAnswers,
            double accuracy,
            String level,
            String recommendation
    ) {
        this.topic = topic;
        this.totalQuestions = totalQuestions;
        this.correctAnswers = correctAnswers;
        this.accuracy = accuracy;
        this.level = level;
        this.recommendation = recommendation;
    }

    public String getTopic() {
        return topic;
    }

    public int getTotalQuestions() {
        return totalQuestions;
    }

    public int getCorrectAnswers() {
        return correctAnswers;
    }

    public double getAccuracy() {
        return accuracy;
    }

    public String getLevel() {
        return level;
    }

    public String getRecommendation() {
        return recommendation;
    }
}