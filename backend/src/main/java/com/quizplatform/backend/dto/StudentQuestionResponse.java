package com.quizplatform.backend.dto;

import java.util.List;

public class StudentQuestionResponse {

    private Long id;
    private String questionText;
    private Integer marks;
    private List<StudentOptionResponse> options;

    public StudentQuestionResponse(
            Long id,
            String questionText,
            Integer marks,
            List<StudentOptionResponse> options
    ) {
        this.id = id;
        this.questionText = questionText;
        this.marks = marks;
        this.options = options;
    }

    public Long getId() {
        return id;
    }

    public String getQuestionText() {
        return questionText;
    }

    public Integer getMarks() {
        return marks;
    }

    public List<StudentOptionResponse> getOptions() {
        return options;
    }
}