package com.example.back.controller;

import com.example.back.model.Conge;
import com.example.back.repository.CongeRepository;
import com.example.back.service.CongeService;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conges")
@CrossOrigin(origins = "http://localhost:4200")
public class CongeController {

    private final CongeService congeService;
    private final CongeRepository congeRepository;

    public CongeController(CongeService congeService, CongeRepository congeRepository) {
        this.congeService = congeService;
        this.congeRepository = congeRepository;
    }

    @GetMapping
    public List<Conge> getAllConges() {
        return congeService.getAllConges();
    }

    @PostMapping(consumes = {MediaType.APPLICATION_JSON_VALUE, MediaType.MULTIPART_FORM_DATA_VALUE})
    public ResponseEntity<Conge> createConge(
            @RequestPart(value = "conge", required = false) Conge conge,
            @RequestPart(value = "file", required = false) MultipartFile file
    ) {
        System.out.println("📩 Demande reçue : " + conge);
        return ResponseEntity.ok(congeService.createConge(conge));
    }

    @GetMapping("/{id}")
    public Conge getConge(@PathVariable Long id) {
        return congeService.getCongeById(id).orElse(null);
    }

    @DeleteMapping("/{id}")
    public void deleteConge(@PathVariable Long id) {
        congeService.deleteConge(id);
    }
    @PutMapping("/update-statut/{id}")
    public ResponseEntity<Conge> updateStatut(@PathVariable Long id, @RequestBody Map<String, String> body) {
        String statut = body.get("statut");
        Conge updated = congeService.updateStatut(id, statut);
        return ResponseEntity.ok(updated);
    }
    @GetMapping("/stats")
    public Map<String, Long> getStats() {
        Map<String, Long> stats = new HashMap<>();
        stats.put("total", congeRepository.count());
        stats.put("validees", congeRepository.countByStatutIgnoreCase("VALIDÉ"));
        stats.put("attente", congeRepository.countByStatutIgnoreCase("EN_ATTENTE"));
        stats.put("refusees", congeRepository.countByStatutIgnoreCase("REFUSÉ"));
        return stats;
    }
}
