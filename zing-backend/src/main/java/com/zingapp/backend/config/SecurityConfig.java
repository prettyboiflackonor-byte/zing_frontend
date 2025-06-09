package com.zingapp.backend.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // Deaktiver CSRF for API
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/**", "/images/**", "/uploads/**").permitAll() // Åpne alle /api/**-kall
                        .anyRequest().authenticated()           // Eventuelle andre ruter krever login
                )
                .httpBasic(Customizer.withDefaults());      // Evt. for å la Basic Auth være aktivert
        return http.build();
    }
}