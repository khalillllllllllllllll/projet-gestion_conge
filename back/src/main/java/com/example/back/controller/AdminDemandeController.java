package com.example.back.controller;

import com.example.back.model.Conge;
import com.example.back.service.AdminDemandeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/demandes")
@CrossOrigin(origins = "http://localhost:4200") // à adapter si nécessaire
public class AdminDemandeController {

    @Autowired
    private AdminDemandeService adminDemandeService;

    // ✅ GET: récupérer toutes les demandes
    @GetMapping
    public List<Conge> getAllDemandes() {
        return adminDemandeService.getAllConge();
    }

    // ✅ PUT: valider une demande
    @PutMapping("/{id}/valider")
    public Conge validerDemande(@PathVariable Long id) {
        return adminDemandeService.validerDemande(id);
    }

    // ✅ PUT: refuser une demande
    @PutMapping("/{id}/refuser")
    public Conge refuserDemande(@PathVariable Long id) {
        return adminDemandeService.refuserDemande(id);
    }

    // ✅ GET: statistiques (facultatif, utilisé dans dashboard admin)
    @GetMapping("/stats")
    public StatsResponse getStats() {
        long enAttente = adminDemandeService.countDemandesEnAttente();
        long valides = adminDemandeService.countDemandesValidees();
        long refuses = adminDemandeService.countDemandesRefusees();

        return new StatsResponse(enAttente, valides, refuses);
    }

    // Classe interne pour le retour des stats
    public static class StatsResponse {
        public long enAttente;
        public long valides;
        public long refuses;

        public StatsResponse(long enAttente, long valides, long refuses) {
            this.enAttente = enAttente;
            this.valides = valides;
            this.refuses = refuses;
        }
    }
}
