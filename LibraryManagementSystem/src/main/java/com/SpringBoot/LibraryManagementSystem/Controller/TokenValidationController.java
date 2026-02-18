package com.SpringBoot.LibraryManagementSystem.Controller;

import com.SpringBoot.LibraryManagementSystem.Service.JWTService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/validate")
public class TokenValidationController {
    
    @Autowired
    private JWTService jwtService;
    
    
    @PostMapping("/token")
    public ResponseEntity<?> validateToken(@RequestBody Map<String, String> request) {
        String token = request.get("token");
        
        if (token == null || token.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(createErrorResponse("Token is required"));
        }
        
        try {
            Map<String, Object> validationResult = jwtService.validateAndGetDetails(token);
            validationResult.put("timestamp", new Date());
            validationResult.put("endpoint", "POST /validate/token");
            
            return ResponseEntity.ok(validationResult);
            
        } catch (Exception e) {
            return ResponseEntity.ok(createErrorResponse("Validation failed: " + e.getMessage()));
        }
    }
    
   
    @GetMapping("/token")
    public ResponseEntity<?> validateTokenGet(@RequestParam("token") String token) {
        if (token == null || token.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(createErrorResponse("Token parameter is required"));
        }
        
        try {
            Map<String, Object> validationResult = jwtService.validateAndGetDetails(token);
            validationResult.put("timestamp", new Date());
            validationResult.put("endpoint", "GET /validate/token?token=YOUR_TOKEN");
            
            return ResponseEntity.ok(validationResult);
            
        } catch (Exception e) {
            return ResponseEntity.ok(createErrorResponse("Validation failed: " + e.getMessage()));
        }
    }
    
    
    @GetMapping("/health")
    public Map<String, String> healthCheck() {
        return Map.of(
            "status", "UP",
            "service", "JWT Token Validator",
            "timestamp", new Date().toString()
        );
    }
    
    
    private Map<String, Object> createErrorResponse(String message) {
        Map<String, Object> error = new HashMap<>();
        error.put("success", false);
        error.put("message", message);
        error.put("timestamp", new Date());
        return error;
    }
}