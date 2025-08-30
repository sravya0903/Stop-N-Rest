package com.tek.HotelService.security;

import com.tek.HotelService.client.AuthClient;
import com.tek.HotelService.dto.TokenRequestDTO;
import feign.FeignException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class TokenAuthFilter extends OncePerRequestFilter {

    @Autowired
    private AuthClient authClient;

    @Override
    protected void doFilterInternal(HttpServletRequest request,
                                    HttpServletResponse response,
                                    FilterChain filterChain)
            throws ServletException, IOException, FeignException {

        String path  = request.getRequestURI();
        String method = request.getMethod();

        /* -------- PUBLIC ENDPOINTS -------- */
        if (method.equalsIgnoreCase("POST") && path.equals("/hotels/add")
         || method.equalsIgnoreCase("GET")  && path.equals("/hotels/add")
         || path.equals("/hotels") || path.startsWith("/hotels/")
         || method.equals("GET")  || path.contains("/public") || path.contains("/search")
         /* NEW: favourites are open */
         || path.startsWith("/favourites")) {
            filterChain.doFilter(request, response);
            return;
        }
        /* ---------------------------------- */

        /* -------- AUTH REQUIRED -------- */
        String authHeader = request.getHeader("Authorization");
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.getWriter().write("Missing or invalid Authorization header");
            return;
        }

        try {
            TokenRequestDTO dto = new TokenRequestDTO(authHeader);
            ResponseEntity<String> result = authClient.validateToken(dto);

            if (!"VALID".equalsIgnoreCase(result.getBody())) {
                response.setStatus(HttpStatus.UNAUTHORIZED.value());
                response.getWriter().write("Token validation failed");
                return;
            }

            filterChain.doFilter(request, response);   // token ok → continue

        } catch (RuntimeException e) {
            response.setStatus(HttpStatus.UNAUTHORIZED.value());
            response.getWriter().write("Unauthorized: " + e.getMessage());
        }
    }
}
