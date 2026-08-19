package com.quizplatform.backend.dto;

import com.quizplatform.backend.entity.Difficulty;

import java.time.LocalDateTime;
import java.util.List;

public class QuestionResponse {

    private Long id;
    private Long quizId;
    private String questionText;
    private Integer marks;
    private String explanation;
    private Difficulty difficulty;
    private LocalDateTime createdAt;
    private List<OptionResponse> options;

    public QuestionResponse(
            Long id,
            Long quizId,
            String questionText,
            Integer marks,
            String explanation,
            Difficulty difficulty,
            LocalDateTime createdAt,
            List<OptionResponse> options
    ) {
        this.id = id;
        this.quizId = quizId;
        this.questionText = questionText;
        this.marks = marks;
        this.explanation = explanation;
        this.difficulty = difficulty;
        this.createdAt = createdAt;
        this.options = options;
    }

    public Long getId() {
        return id;
    }

    public Long getQuizId() {
        return quizId;
    }

    public String getQuestionText() {
        return questionText;
    }

    public Integer getMarks() {
        return marks;
    }

    public String getExplanation() {
        return explanation;
    }

    public Difficulty getDifficulty() {
        return difficulty;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public List<OptionResponse> getOptions() {
        return options;
    }
}