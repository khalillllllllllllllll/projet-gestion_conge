package com.example.back.auth;

import com.example.back.model.User;
import com.example.back.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    public void register(RegisterRequest req) {
        if (userRepository.findByEmail(req.email).isPresent()) {
            throw new RuntimeException("Email déjà utilisé");
        }

        User user = new User();
        user.setNom(req.nom);
        user.setEmail(req.email);
        user.setPassword(req.password); // mot de passe non encodé
        user.setRole(req.role != null ? req.role : User.Role.EMPLOYE);


        userRepository.save(user);
    }

    public AuthResponse login(AuthRequest req) {
        User user = userRepository.findByEmail(req.email)
                .orElseThrow(() -> new RuntimeException("Utilisateur non trouvé"));

        if (!req.password.equals(user.getPassword())) {
            throw new RuntimeException("Mot de passe incorrect");
        }

        return new AuthResponse("fake-jwt-token", user.getRole());
    }
}