package com.example.back.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class Conge {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "id_employer")
    private Long idEmployer;

    private String type;

    private LocalDate dateDebut;
    private LocalDate dateFin;

    private String motif;

    private String statut;

    public Conge() {}

    public Conge(Long idEmployer, String type, LocalDate dateDebut, LocalDate dateFin, String motif, String statut) {
        this.idEmployer = idEmployer;
        this.type = type;
        this.dateDebut = dateDebut;
        this.dateFin = dateFin;
        this.motif = motif;
        this.statut = statut;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getIdEmployer() { return idEmployer; }
    public void setIdEmployer(Long idEmployer) { this.idEmployer = idEmployer; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }

    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }

    public String getMotif() { return motif; } // ✅ correctement nommé
    public void setMotif(String motif) { this.motif = motif; } // ✅ fixé

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }
}
