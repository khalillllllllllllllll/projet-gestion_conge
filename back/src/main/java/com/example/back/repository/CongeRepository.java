package com.example.back.repository;



import com.example.back.model.Conge;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CongeRepository extends JpaRepository<Conge, Long> {
    // 🔁 Méthode pour filtrer selon statut
    long countByStatut(String statut);

    // (Optionnel) Tu peux aussi ajouter pour l’avenir
    List<Conge> findByStatut(String statut);
    long countByStatutIgnoreCase(String statut);
}
