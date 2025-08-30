package com.tek.AuthService.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import javax.crypto.KeyGenerator;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.Date;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtService {

    
	
	
	private final String secretKey ;                 // base64‑encoded
    private final long   EXPIRATION_MS = 1000 * 60 * 60 * 10;   // 10 h

    public JwtService() {
        // 0.12 needs a 256‑bit key for HS256
        try {
            KeyGenerator keyGen = KeyGenerator.getInstance("HmacSha256");
            SecretKey sk = keyGen.generateKey();
            this.secretKey = Base64.getEncoder().encodeToString(sk.getEncoded());
        } catch (NoSuchAlgorithmException e) {
            throw new RuntimeException(e);
        }
    }

    //  Public API  
//    public String generateToken(String email,
//                                String name,
//                                String mobileNo,
//                                String role) {
//
//        return Jwts.builder()
//                   .claims().add(Map.of(
//                       "name",      name,
//                       "mobileNo",  mobileNo,
//                       "role",      role
//                   )).subject(email).and()
//                   .issuedAt(new Date(System.currentTimeMillis()))
//                   .expiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
//                   .signWith(getKey(), Jwts.SIG.HS256)
//                   .compact();
//    }
    
 //  DB‑generated id
    public String generateToken(Long id,
            String email,
            String name,
            String mobileNo,
            String role) {

             return Jwts.builder()
                   .claims().add(Map.of(
                                      "id",        id,
                                     "email",     email,        
                                      "name",      name,
                                      "mobileNo",  mobileNo,
                                        "role",      role
                                      )).subject(email)               
                               .and()
                         .issuedAt(new Date(System.currentTimeMillis()))
                           .expiration(new Date(System.currentTimeMillis() + EXPIRATION_MS))
                          .signWith(getKey(), Jwts.SIG.HS256)
                         .compact();
                   }


   
    public Long extractUserId(String token) {
        return extractClaim(token, c -> c.get("id", Long.class));
    }


    public boolean validateToken(String token, UserDetails userDetails) {
        String email = extractEmail(token);
        return email.equals(userDetails.getUsername()) && !isTokenExpired(token);
    }
//    
//    public boolean validateTokenn(String token, ) {
//        String email = extractEmail(token);
//        return email.equals(userDetails.getUsername()) && !isTokenExpired(token);
//    }
    public boolean validateTokenn(String token) {
        return !isTokenExpired(token);
    }

    

    public String extractEmail(String token)      { return extractClaim(token, Claims::getSubject); }
    public String extractName(String token)       { return extractClaim(token, c -> c.get("name",      String.class)); }
    public String extractMobileNo(String token)   { return extractClaim(token, c -> c.get("mobileNo", String.class)); }
    public String extractRole(String token)       { return extractClaim(token, c -> c.get("role",     String.class)); }

    
    private boolean isTokenExpired(String token)  { return extractExpiration(token).before(new Date()); }
    private Date    extractExpiration(String token){ return extractClaim(token, Claims::getExpiration); }

    private <T> T extractClaim(String token, Function<Claims,T> resolver) {
        return resolver.apply(extractAllClaims(token));
    }

    private Claims extractAllClaims(String token) {
        return Jwts.parser()
                   .verifyWith(getKey())
                   .build()
                   .parseSignedClaims(token)
                   .getPayload();
    }

    private SecretKey getKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
