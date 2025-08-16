package com.example.back.controller;

import com.example.back.model.TypeConge;
import com.example.back.service.TypeCongeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/types-conge")
@CrossOrigin(origins = "http://localhost:4200") // adapte si besoin
public class TypeCongeController {

    @Autowired
    private TypeCongeService typeCongeService;

    // GET: liste des types
    @GetMapping
    public List<TypeConge> getAllTypes() {
        return typeCongeService.getAllTypes();
    }

    // POST: ajouter un type
    @PostMapping
    public TypeConge addType(@RequestBody TypeConge typeConge) {
        return typeCongeService.addType(typeConge.getNom());
    }

    // DELETE: supprimer un type
    @DeleteMapping("/{id}")
    public void deleteType(@PathVariable Long id) {
        typeCongeService.deleteType(id);
    }

    // PUT: modifier un type
    @PutMapping("/{id}")
    public TypeConge updateType(@PathVariable Long id, @RequestBody TypeConge updated) {
        return typeCongeService.updateType(id, updated.getNom());
    }
}
