package com.example.back.model;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY) // préciser la stratégie
    private Long id;

    private String nom;

    @Column(unique = true)
    private String email;

    private String password;
    @Enumerated(EnumType.STRING)
    private Role role = Role.valueOf("EMPLOYE"); // ADMIN ou EMPLOYE
    public enum Role {
        ADMIN,
        EMPLOYE;


    }
    public User(String email, String nom, String password, Role role) {
        this.email = email;
        this.nom = nom;
        this.password = password;
        this.role = role;
    }

    public User() {

    }

    // Getter et Setter
    public Long getId() {
        return id;
    }

    public void setId(Long id) {  // Correction setter id
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {  // Correction setter nom
        this.nom = nom;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = Role.valueOf(String.valueOf(role));
    }
}
