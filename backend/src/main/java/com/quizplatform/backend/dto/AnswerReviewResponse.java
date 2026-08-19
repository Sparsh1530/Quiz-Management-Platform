package com.quizplatform.backend.dto;

public class AnswerReviewResponse {

    private Long questionId;
    private String questionText;

    private Long selectedOptionId;
    private String selectedOptionText;

    private Long correctOptionId;
    private String correctOptionText;

    private boolean correct;
    private String explanation;

    public AnswerReviewResponse(
            Long questionId,
            String questionText,
            Long selectedOptionId,
            String selectedOptionText,
            Long correctOptionId,
            String correctOptionText,
            boolean correct,
            String explanation
    ) {
        this.questionId = questionId;
        this.questionText = questionText;
        this.selectedOptionId = selectedOptionId;
        this.selectedOptionText = selectedOptionText;
        this.correctOptionId = correctOptionId;
        this.correctOptionText = correctOptionText;
        this.correct = correct;
        this.explanation = explanation;
    }

    public Long getQuestionId() {
        return questionId;
    }

    public String getQuestionText() {
        return questionText;
    }

    public Long getSelectedOptionId() {
        return selectedOptionId;
    }

    public String getSelectedOptionText() {
        return selectedOptionText;
    }

    public Long getCorrectOptionId() {
        return correctOptionId;
    }

    public String getCorrectOptionText() {
        return correctOptionText;
    }

    public boolean isCorrect() {
        return correct;
    }

    public String getExplanation() {
        return explanation;
    }
}