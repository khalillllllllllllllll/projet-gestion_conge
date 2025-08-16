package com.example.back.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Employe {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;
    private String prenom;
    private String email;
    private String role;
    public Employe() {}
    public Employe( long id ,String nom,String prenom,String email,String role) {
        this.id=id;
        this.nom=nom;
        this.prenom=prenom;
        this.email=email;
        this.role=role;
    }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getNom() { return nom; }
    public void setNom(String nom) { this.nom = nom; }
    public String getPrenom() { return prenom; }
    public void setPrenom(String prenom) { this.prenom= prenom; }
    public String getEmail() { return email; }
    public void setEmail(String nom) { this.email = email; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    // Getters, setters, constructeur
}

