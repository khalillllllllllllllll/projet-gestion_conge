package com.example.back.auth;

import com.example.back.model.User;

public class RegisterRequest {
    public String nom;
    public String email;
    public String password;
    public User.Role role;
}
