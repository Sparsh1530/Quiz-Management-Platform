package com.quizplatform.backend.dto;

import java.util.List;

public class PerformanceInsightResponse {

    private double overallAccuracy;

    private String overallLevel;

    private String strongestTopic;

    private String weakestTopic;

    private String focusMessage;

    private List<TopicPerformanceResponse> topics;

    public PerformanceInsightResponse(
            double overallAccuracy,
            String overallLevel,
            String strongestTopic,
            String weakestTopic,
            String focusMessage,
            List<TopicPerformanceResponse> topics
    ) {
        this.overallAccuracy = overallAccuracy;
        this.overallLevel = overallLevel;
        this.strongestTopic = strongestTopic;
        this.weakestTopic = weakestTopic;
        this.focusMessage = focusMessage;
        this.topics = topics;
    }

    public double getOverallAccuracy() {
        return overallAccuracy;
    }

    public String getOverallLevel() {
        return overallLevel;
    }

    public String getStrongestTopic() {
        return strongestTopic;
    }

    public String getWeakestTopic() {
        return weakestTopic;
    }

    public String getFocusMessage() {
        return focusMessage;
    }

    public List<TopicPerformanceResponse> getTopics() {
        return topics;
    }
}