package com.SpringBoot.LibraryManagementSystem.Controller;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
public class TestController {
    
    // Test endpoint without security
    @PostMapping("/test-register")
    public Map<String, String> testRegister(@RequestBody Map<String, String> user) {
        return Map.of(
            "message", "Registration successful (test)",
            "username", user.get("username"),
            "status", "working"
        );
    }
    
    // Another test endpoint
    @PostMapping("/api/auth/test")
    public Map<String, String> testAuth(@RequestBody Map<String, String> data) {
        return Map.of(
            "message", "API is working",
            "data", data.toString()
        );
    }
    
    // GET endpoint to test
    @GetMapping("/api/auth/test-get")
    public Map<String, String> testGet() {
        return Map.of("status", "GET is working");
    }
}