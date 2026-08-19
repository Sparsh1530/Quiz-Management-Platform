package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.PerformanceInsightResponse;
import com.quizplatform.backend.service.PerformanceInsightService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/student/performance")
public class PerformanceInsightController {

    private final PerformanceInsightService performanceInsightService;

    public PerformanceInsightController(
            PerformanceInsightService performanceInsightService) {

        this.performanceInsightService =
                performanceInsightService;
    }

    @GetMapping("/{attemptId}")
    public ResponseEntity<PerformanceInsightResponse>
    getPerformanceInsight(
            @PathVariable Long attemptId) {

        return ResponseEntity.ok(
                performanceInsightService
                        .getPerformanceInsight(attemptId)
        );
    }
}