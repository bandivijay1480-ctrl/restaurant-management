package com.vijay.restaurant.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.vijay.restaurant.entity.User;
import com.vijay.restaurant.service.UserService;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {

    @Autowired
    private UserService userService;
    
    @GetMapping("/test")
    public String testLogin() {
        return "Login successful! Welcome to Restaurant Management System.";
    }
    @GetMapping("/me")
    public Map<String, Object> getCurrentUser(Authentication authentication) {

        String role = authentication.getAuthorities()
                .iterator()
                .next()
                .getAuthority();

        return Map.of(
            "username", authentication.getName(),
            "role", role
        );
    }

    @PostMapping("/register")
    public Map<String, Object> registerUser(@RequestBody User user) {

        User savedUser = userService.registerUser(user);

        return Map.of(
            "message", "Registration successful",
            "id", savedUser.getId(),
            "username", savedUser.getUsername(),
            "email", savedUser.getEmail(),
            "role", savedUser.getRole()
        );
    }
}