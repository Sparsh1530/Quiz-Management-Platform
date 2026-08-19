package com.quizplatform.backend.dto;

public class OptionResponse {

    private Long id;
    private String optionText;
    private boolean correct;

    public OptionResponse(Long id, String optionText, boolean correct) {
        this.id = id;
        this.optionText = optionText;
        this.correct = correct;
    }

    public Long getId() {
        return id;
    }

    public String getOptionText() {
        return optionText;
    }

    public boolean isCorrect() {
        return correct;
    }
}