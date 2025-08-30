package com.tek.AuthService.controller;

import com.tek.AuthService.dto.AuthResponse;
import com.tek.AuthService.dto.LoginRequest;
import com.tek.AuthService.dto.RegisterRequest;
import com.tek.AuthService.dto.TokenRequestDTO;
import com.tek.AuthService.security.JwtService;
import com.tek.AuthService.security.UserDetailsServiceImpl;
import com.tek.AuthService.service.AuthServiceImpl;
import com.tek.AuthService.entity.User;
import com.tek.AuthService.repository.UserRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")

public class AuthController {

    @Autowired
    private AuthServiceImpl authService;

    @Autowired
    private JwtService jwtService;
    
    private UserDetailsServiceImpl userDetails;

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

     
//    @GetMapping("/validate")
//    public ResponseEntity<AuthResponse> validateToken(@RequestHeader("Authorization") String token) {
//        String jwt = token.startsWith("Bearer ") ? token.substring(7) : token;
//
//        String email = jwtService.extractEmail(jwt);
//
//        User user = userRepository.findByEmail(email)
//                        .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if (!jwtService.validateToken(jwt, new org.springframework.security.core.userdetails.User(
//                user.getEmail(), user.getPassword(), java.util.Collections.emptyList()))) {
//            return ResponseEntity.status(401).build();
//        }
//
//        AuthResponse response = new AuthResponse(
//                jwt,
//                user.getEmail(),
//                user.getName(),
//                user.getRole(),
//                user.getMobileNo()
//        );
//
//        return ResponseEntity.ok(response);
//    }
    
//    @GetMapping("/validate")
//    public ResponseEntity<String> validateToken(@RequestHeader("Authorization") String token) {
//    	 System.out.println("Received token in AuthService: " + token);
//    	String jwt = token.startsWith("Bearer ") ? token.substring(7) : token;
//       
//
//        String email = jwtService.extractEmail(jwt);
//
//        User user = userRepository.findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        boolean isValid = jwtService.validateToken(jwt, new org.springframework.security.core.userdetails.User(
//                user.getEmail(), user.getPassword(), java.util.Collections.emptyList()));
//
//        if (!isValid) {
//            return ResponseEntity.status(401).body("INVALID");
//        }
//
//        return ResponseEntity.ok("VALID");
//    }
//
//    
    @PostMapping("/validate")
    public ResponseEntity<String> validateToken(@RequestBody TokenRequestDTO request) {
        String token = request.getToken();
        System.out.println("Received token in AuthService: " + token);

        String jwt = token.startsWith("Bearer ") ? token.substring(7) : token;

        String email = jwtService.extractEmail(jwt);
        System.out.println(email);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        System.out.println(user);

        boolean isValid = jwtService.validateToken(jwt, new org.springframework.security.core.userdetails.User(
                user.getEmail(), user.getPassword(), java.util.Collections.emptyList()));

        if (!isValid) {
        	return ResponseEntity.status(401).body("INVALID");
        }
        //}
//        User user = userRepository.findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        if (!jwtService.validateTokenn(token)) {
//            return ResponseEntity.status(401).body("INVALID");
//        }


        return ResponseEntity.ok("VALID");
    }



    @GetMapping("/user-id")
    public ResponseEntity<Long> getUserIdByEmail(@RequestParam String email) {
        Long userId = authService.getUserIdByEmail(email);
        return ResponseEntity.ok(userId);
    }

}
