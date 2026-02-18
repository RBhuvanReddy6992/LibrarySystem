package com.SpringBoot.LibraryManagementSystem.Service;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JWTService {

    private static final String SECRET_KEY = "ThisIsASecureSecretKeyForJWTGeneration123456";
    private static final long EXPIRATION_TIME = 1000 * 60 * 60; // 1 hour
    
    
 // Add this method to your JWTService class
    public Map<String, Object> validateAndGetDetails(String token) {
        Map<String, Object> result = new HashMap<>();
        
        try {
            // Extract basic info
            String username = extractUsername(token);
            Date expiration = extractExpiration(token);
            boolean expired = isTokenExpired(token);
            
            // Calculate time remaining
            long timeRemaining = expiration.getTime() - System.currentTimeMillis();
            long secondsRemaining = timeRemaining / 1000;
            
            // Prepare response
            result.put("username", username);
            result.put("expiresAt", expiration);
            result.put("isExpired", expired);
            result.put("isValid", !expired);
            result.put("timeRemainingSeconds", secondsRemaining);
            result.put("timeRemainingFormatted", formatTime(secondsRemaining));
            
            // Token structure
            String[] parts = token.split("\\.");
            result.put("hasValidStructure", parts.length == 3);
            result.put("header", parts[0]);
            result.put("payload", parts[1]);
            result.put("signaturePreview", parts[2].substring(0, Math.min(10, parts[2].length())) + "...");
            
        } catch (Exception e) {
            result.put("isValid", false);
            result.put("error", e.getMessage());
        }
        
        return result;
    }

    // Helper method for formatting time
    private String formatTime(long seconds) {
        if (seconds < 60) {
            return seconds + " seconds";
        } else if (seconds < 3600) {
            return (seconds / 60) + " minutes " + (seconds % 60) + " seconds";
        } else {
            long hours = seconds / 3600;
            long minutes = (seconds % 3600) / 60;
            long secs = seconds % 60;
            return hours + " hours " + minutes + " minutes " + secs + " seconds";
        }
    }

    
    private Key getSigningKey() {
        return Keys.hmacShaKeyFor(SECRET_KEY.getBytes());
    }

    
    public String generateToken(String username) {
        Map<String, Object> claims = new HashMap<>();
        return createToken(claims, username);
    }

    
    private String createToken(Map<String, Object> claims, String subject) {
        return Jwts.builder()
                .setClaims(claims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))
                .signWith(getSigningKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    
    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    
    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    
    private Claims extractAllClaims(String token) {
        return Jwts.parserBuilder()
                .setSigningKey(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

   
    private Boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    
    public Boolean validateToken(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return (username.equals(userDetails.getUsername()) && !isTokenExpired(token));
    }
}