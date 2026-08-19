package com.quizplatform.backend.controller;

import com.quizplatform.backend.dto.AdminUserResponse;
import com.quizplatform.backend.dto.AdminUserUpdateRequest;
import com.quizplatform.backend.dto.AttemptHistoryResponse;
import com.quizplatform.backend.service.AdminUserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserManagementController {

    private final AdminUserService adminUserService;

    public UserManagementController(
            AdminUserService adminUserService
    ) {
        this.adminUserService = adminUserService;
    }

    @GetMapping
    public ResponseEntity<List<AdminUserResponse>> getStudents(
            @RequestParam(required = false) String search
    ) {
        return ResponseEntity.ok(
                adminUserService.getStudents(search)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<AdminUserResponse> getStudent(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                adminUserService.getStudentById(id)
        );
    }

    @PutMapping("/{id}")
    public ResponseEntity<AdminUserResponse> updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody AdminUserUpdateRequest request
    ) {
        return ResponseEntity.ok(
                adminUserService.updateStudent(id, request)
        );
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<AdminUserResponse> updateStatus(
            @PathVariable Long id,
            @RequestParam boolean active
    ) {
        return ResponseEntity.ok(
                adminUserService.updateStatus(id, active)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteStudent(
            @PathVariable Long id
    ) {
        adminUserService.deleteStudent(id);

        return ResponseEntity.ok(
                "Student deleted successfully"
        );
    }

    @GetMapping("/{id}/attempts")
    public ResponseEntity<List<AttemptHistoryResponse>> getStudentAttempts(
            @PathVariable Long id
    ) {
        return ResponseEntity.ok(
                adminUserService.getStudentAttempts(id)
        );
    }
}