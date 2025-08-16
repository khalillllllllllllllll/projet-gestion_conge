package com.example.back.service;

import com.example.back.model.Conge;
import com.example.back.repository.CongeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AdminDemandeService {

    @Autowired
    private CongeRepository demandeCongeRepository;

    // ✅ Récupérer toutes les demandes
    public List<Conge> getAllConge() {
        return demandeCongeRepository.findAll();
    }

    // ✅ Valider une demande
    public Conge validerDemande(Long id) {
        Conge demande = demandeCongeRepository.findById(id).orElseThrow();
        demande.setStatut("VALIDÉ");
        return demandeCongeRepository.save(demande);
    }

    // ✅ Refuser une demande
    public Conge refuserDemande(Long id) {
        Conge demande = demandeCongeRepository.findById(id).orElseThrow();
        demande.setStatut("REFUSÉ");
        return demandeCongeRepository.save(demande);
    }

    // ✅ (Optionnel) Statistiques
    public long countDemandesEnAttente() {
        return demandeCongeRepository.countByStatut("EN_ATTENTE");
    }

    public long countDemandesValidees() {
        return demandeCongeRepository.countByStatut("VALIDÉ");
    }

    public long countDemandesRefusees() {
        return demandeCongeRepository.countByStatut("REFUSÉ");
    }
}
