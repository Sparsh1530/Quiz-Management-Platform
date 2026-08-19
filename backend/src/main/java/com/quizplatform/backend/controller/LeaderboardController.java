package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.LeaderboardEntryResponse;
import com.quizplatform.backend.service.QuizAttemptService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class LeaderboardController {

    private final QuizAttemptService quizAttemptService;

    public LeaderboardController(
            QuizAttemptService quizAttemptService
    ) {
        this.quizAttemptService = quizAttemptService;
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<LeaderboardEntryResponse>> getLeaderboard() {
        return ResponseEntity.ok(
                quizAttemptService.getLeaderboard()
        );
    }
}