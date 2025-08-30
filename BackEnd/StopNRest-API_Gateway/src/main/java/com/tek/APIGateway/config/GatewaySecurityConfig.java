package com.tek.APIGateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;

@Configuration
public class GatewaySecurityConfig {

    @Bean
    public SecurityWebFilterChain securityWebFilterChain(ServerHttpSecurity http) {
        return http
            .csrf(csrf -> csrf.disable())  // Disable CSRF
            .authorizeExchange(exchanges -> exchanges
                .anyExchange().permitAll() // Allow all requests
            )
            .httpBasic(httpBasic -> httpBasic.disable()) // Disable HTTP Basic Auth popup
      .formLogin(formLogin -> formLogin.disable()) // Disable default login page
            .build();
    }
}
