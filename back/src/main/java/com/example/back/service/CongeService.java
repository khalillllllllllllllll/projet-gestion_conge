package com.example.back.service;

import com.example.back.model.Conge;
import com.example.back.repository.CongeRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.GetMapping;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
public class CongeService {

    private final CongeRepository congeRepository;

    public CongeService(CongeRepository congeRepository) {
        this.congeRepository = congeRepository;
    }

    // 🔹 Récupérer tous les congés
    public List<Conge> getAllConges() {
        return congeRepository.findAll();
    }

    // 🔹 Créer une nouvelle demande de congé
    public Conge createConge(Conge conge) {
        return congeRepository.save(conge);
    }

    // 🔹 Récupérer un congé par son ID
    public Optional<Conge> getCongeById(Long id) {
        return congeRepository.findById(id);
    }

    // 🔹 Supprimer un congé
    public void deleteConge(Long id) {
        congeRepository.deleteById(id);
    }

    // 🔹 Mettre à jour le statut (Validé / Refusé)

    public Conge updateStatut(Long id, String statut) {
        Conge conge = congeRepository.findById(id).orElseThrow();
        conge.setStatut(statut);
        return congeRepository.save(conge);
    }



}
