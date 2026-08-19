package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.QuestionRequest;
import com.quizplatform.backend.dto.QuestionResponse;
import com.quizplatform.backend.dto.StudentQuestionResponse;
import com.quizplatform.backend.service.QuestionService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;


import java.util.List;

@RestController
@RequestMapping("/api")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @PostMapping("/quizzes/{quizId}/questions")
    public ResponseEntity<QuestionResponse> createQuestion(
            @PathVariable Long quizId,
            @Valid @RequestBody QuestionRequest request
    ) {
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        questionService.createQuestion(
                                quizId,
                                request
                        )
                );
    }

    @GetMapping("/quizzes/{quizId}/questions")
    public ResponseEntity<List<QuestionResponse>>
    getQuestionsByQuiz(
            @PathVariable Long quizId
    ) {
        return ResponseEntity.ok(
                questionService.getQuestionsByQuiz(quizId)
        );
    }

    @PutMapping("/questions/{id}")
    public ResponseEntity<QuestionResponse> updateQuestion(
            @PathVariable Long id,
            @Valid @RequestBody QuestionRequest request
    ) {
        return ResponseEntity.ok(
                questionService.updateQuestion(id, request)
        );
    }

    @DeleteMapping("/questions/{id}")
    public ResponseEntity<String> deleteQuestion(
            @PathVariable Long id
    ) {
        questionService.deleteQuestion(id);

        return ResponseEntity.ok(
                "Question deleted successfully"
        );
    }
    @GetMapping("/student/quizzes/{quizId}/questions")
    public ResponseEntity<List<StudentQuestionResponse>>
    getStudentQuestions(
        @PathVariable Long quizId
    ) {
        return ResponseEntity.ok(questionService.getStudentQuestions(quizId));
    }
}