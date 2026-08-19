package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.StudentDashboardDTO;
import com.quizplatform.backend.entity.User;
import com.quizplatform.backend.repository.UserRepository;
import com.quizplatform.backend.service.StudentDashboardService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/student")
public class StudentDashboardController {

    private final StudentDashboardService studentDashboardService;
    private final UserRepository userRepository;

    public StudentDashboardController(StudentDashboardService studentDashboardService,
                                       UserRepository userRepository) {
        this.studentDashboardService = studentDashboardService;
        this.userRepository = userRepository;
    }

    @GetMapping("/dashboard")
    public ResponseEntity<StudentDashboardDTO> getDashboardStats() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Authenticated user not found"));

        StudentDashboardDTO stats = studentDashboardService.getStudentDashboardStats(user.getId());
        return ResponseEntity.ok(stats);
    }
}