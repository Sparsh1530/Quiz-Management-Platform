package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.QuizResultResponse;
import com.quizplatform.backend.dto.StartAttemptResponse;
import com.quizplatform.backend.dto.SubmitQuizRequest;
import com.quizplatform.backend.service.QuizAttemptService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import com.quizplatform.backend.dto.AnswerReviewResponse;
import java.util.List;
@RestController
@RequestMapping("/api/student")
public class QuizAttemptController {

    private final QuizAttemptService quizAttemptService;

    public QuizAttemptController(
            QuizAttemptService quizAttemptService
    ) {
        this.quizAttemptService = quizAttemptService;
    }

    @PostMapping("/quizzes/{quizId}/start")
    public ResponseEntity<StartAttemptResponse> startAttempt(
            @PathVariable Long quizId,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                quizAttemptService.startAttempt(
                        quizId,
                        email
                )
        );
    }

    @PostMapping("/attempts/{attemptId}/submit")
    public ResponseEntity<QuizResultResponse> submitAttempt(
            @PathVariable Long attemptId,
            @Valid @RequestBody SubmitQuizRequest request,
            Authentication authentication
    ) {

        String email = authentication.getName();

        return ResponseEntity.ok(
                quizAttemptService.submitAttempt(
                        attemptId,
                        email,
                        request
                )
        );
    }
    @GetMapping("/attempts/{attemptId}/result")
public ResponseEntity<QuizResultResponse> getAttemptResult(
        @PathVariable Long attemptId,
        Authentication authentication
) {

    return ResponseEntity.ok(
            quizAttemptService.getAttemptResult(
                    attemptId,
                    authentication.getName()
            )
    );
}
@GetMapping("/attempts")
public ResponseEntity<?> getStudentAttempts(
        Authentication authentication
) {

    return ResponseEntity.ok(
            quizAttemptService.getStudentAttempts(
                    authentication.getName()
            )
    );
}
@GetMapping("/attempts/{attemptId}/review")
public ResponseEntity<List<AnswerReviewResponse>> getAttemptReview(
        @PathVariable Long attemptId,
        Authentication authentication
) {
    return ResponseEntity.ok(
            quizAttemptService.getAttemptReview(
                    attemptId,
                    authentication.getName()
            )
    );
}
}