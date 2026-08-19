package com.quizplatform.backend.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class TestController {

    @GetMapping
    public String publicTest() {
        return "Quiz Platform Backend is running!";
    }

    @GetMapping("/protected")
    public String protectedTest() {
        return "JWT authentication is working!";
    }
}