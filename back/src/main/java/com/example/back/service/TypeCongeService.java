package com.example.back.service;

import com.example.back.model.TypeConge;
import com.example.back.repository.TypeCongeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TypeCongeService {

    @Autowired
    private TypeCongeRepository typeCongeRepository;

    public List<TypeConge> getAllTypes() {
        return typeCongeRepository.findAll();
    }

    public TypeConge addType(String nom) {
        return typeCongeRepository.save(new TypeConge(nom));
    }

    public void deleteType(Long id) {
        typeCongeRepository.deleteById(id);
    }

    public TypeConge updateType(Long id, String nom) {
        TypeConge type = typeCongeRepository.findById(id).orElseThrow();
        type.setNom(nom);
        return typeCongeRepository.save(type);
    }
}
