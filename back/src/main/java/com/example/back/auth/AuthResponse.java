package com.example.back.auth;

import com.example.back.model.User;

public class AuthResponse {
    private String token;
    private User.Role role;

    public AuthResponse(String token, User.Role role) {
        this.token = token;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public User.Role getRole() {
        return role;
    }
}
