package com.tek.Bookings_Service.Config;




import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.configuration.*;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

 @Bean
 public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
     http
         .cors()                                
         .and()
         .csrf().disable()                      
         .authorizeHttpRequests()
             .requestMatchers("/api/bookings/**").permitAll()  
             .anyRequest().permitAll()
         .and()
         .sessionManagement()
             .sessionCreationPolicy(SessionCreationPolicy.STATELESS);

     
     // http.addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);

     return http.build();
 }
}
