package com.tek.AuthService.service;

import com.tek.AuthService.dto.RegisterRequest;
import com.tek.AuthService.dto.LoginRequest;
import com.tek.AuthService.dto.AuthResponse;
import com.tek.AuthService.entity.User;
import com.tek.AuthService.repository.UserRepository;
import com.tek.AuthService.security.JwtService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl {

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private AuthenticationManager authManager;

    @Autowired
    private JwtService jwtService;

    
    public AuthResponse register(RegisterRequest req) {

        // Save user
        User user = new User();
        user.setName(req.getName());
        user.setEmail(req.getEmail());
        user.setMobileNo(req.getMobileNo());
        user.setPassword(passwordEncoder.encode(req.getPassword()));
        user.setRole(req.getRole());
        user = userRepo.save(user); 

        
        String token = jwtService.generateToken(
                user.getId(),                          
                user.getEmail(),
                user.getName(),
                user.getMobileNo(),
                user.getRole()
        );

       
        return new AuthResponse(
                token,
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getMobileNo(),
                user.getRole()
        );
    }

    
    public AuthResponse login(LoginRequest req) {

       
        authManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        req.getEmail(), req.getPassword()
                )
        );

       
        User user = userRepo.findByEmail(req.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        
        String token = jwtService.generateToken(
                user.getId(),                          
                user.getEmail(),
                user.getName(),
                user.getMobileNo(),
                user.getRole()
        );

       
        return new AuthResponse(
                token,
                user.getId(),
                user.getEmail(),
                user.getName(),
                user.getMobileNo(),
                user.getRole()
        );
    }

    public Long getUserIdByEmail(String email) {
        return userRepo.findByEmail(email)
                .map(User::getId)
                .orElseThrow();
    }
}
