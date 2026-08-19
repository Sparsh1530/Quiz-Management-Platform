package com.quizplatform.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class RoleTestController {

    @GetMapping("/student/test")
    public String studentTest() {
        return "Student access granted!";
    }

    @GetMapping("/admin/test")
    public String adminTest() {
        return "Admin access granted!";
    }
}