package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.QuizRequest;
import com.quizplatform.backend.dto.QuizResponse;
import com.quizplatform.backend.entity.Difficulty;
import com.quizplatform.backend.entity.QuizStatus;
import com.quizplatform.backend.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/quizzes")
public class QuizController {

    private final QuizService quizService;

    public QuizController(QuizService quizService) {
        this.quizService = quizService;
    }

    @PostMapping
    public ResponseEntity<QuizResponse> createQuiz(
            @Valid @RequestBody QuizRequest request
    ) {
        QuizResponse response = quizService.createQuiz(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping
    public ResponseEntity<List<QuizResponse>> getAllQuizzes() {
        return ResponseEntity.ok(
                quizService.getAllQuizzes()
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<QuizResponse> getQuizById(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                quizService.getQuizById(id)
        );
    }
    @PutMapping("/{id}")
public ResponseEntity<QuizResponse> updateQuiz(
        @PathVariable Long id,
        @Valid @RequestBody QuizRequest request
) {
    return ResponseEntity.ok(
            quizService.updateQuiz(id, request)
    );
}

@DeleteMapping("/{id}")
public ResponseEntity<String> deleteQuiz(
        @PathVariable Long id
) {
    quizService.deleteQuiz(id);

    return ResponseEntity.ok(
            "Quiz deleted successfully"
    );
}

@PatchMapping("/{id}/status")
public ResponseEntity<QuizResponse> updateQuizStatus(
        @PathVariable Long id,
        @RequestParam QuizStatus status
) {
    return ResponseEntity.ok(
            quizService.updateQuizStatus(id, status)
    );
}
@GetMapping("/published")
public ResponseEntity<List<QuizResponse>> getPublishedQuizzes() {
    return ResponseEntity.ok(
            quizService.getPublishedQuizzes()
    );
}

@GetMapping("/discover")
public ResponseEntity<List<QuizResponse>> discoverQuizzes(
        @RequestParam(required = false) String search,
        @RequestParam(required = false) Long categoryId,
        @RequestParam(required = false) Difficulty difficulty
) {
    return ResponseEntity.ok(
            quizService.searchPublishedQuizzes(
                    search,
                    categoryId,
                    difficulty
            )
    );
}

}