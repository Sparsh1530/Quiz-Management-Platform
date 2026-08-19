package com.quizplatform.backend.security;

import com.quizplatform.backend.entity.User;
import com.quizplatform.backend.repository.UserRepository;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

        private final JwtService jwtService;
        private final UserRepository userRepository;

        public JwtAuthenticationFilter(
                        JwtService jwtService,
                        UserRepository userRepository) {
                this.jwtService = jwtService;
                this.userRepository = userRepository;
        }

        @Override
        protected void doFilterInternal(
                        HttpServletRequest request,
                        HttpServletResponse response,
                        FilterChain filterChain) throws ServletException, IOException {

                String authHeader = request.getHeader("Authorization");

                // Debug
                System.out.println("AUTH HEADER: " + authHeader);

                // No Authorization header
                if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                        filterChain.doFilter(request, response);
                        return;
                }

                // Extract JWT
                String token = authHeader.substring(7);

                System.out.println("JWT TOKEN RECEIVED: YES");

                try {

                        // Validate token first
                        if (!jwtService.isTokenValid(token)) {
                                System.out.println("JWT TOKEN INVALID");
                                filterChain.doFilter(request, response);
                                return;
                        }

                        // Extract email from JWT
                        String email = jwtService.extractEmail(token);

                        System.out.println("JWT EMAIL: " + email);

                        // Find user
                        User user = userRepository.findByEmail(email).orElse(null);

                        System.out.println("USER FOUND: " + (user != null));

                        if (user == null) {
                                System.out.println("USER NOT FOUND");
                                filterChain.doFilter(request, response);
                                return;
                        }

                        System.out.println("USER ROLE: " + user.getRole());

                        // Don't overwrite existing authentication
                        if (SecurityContextHolder.getContext().getAuthentication() == null) {

                                // Convert STUDENT -> ROLE_STUDENT
                                SimpleGrantedAuthority authority = new SimpleGrantedAuthority(
                                                "ROLE_" + user.getRole().name());

                                System.out.println(
                                                "AUTHORITY: " + authority.getAuthority());

                                // Create authenticated user
                                UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(
                                                user.getEmail(),
                                                null,
                                                List.of(authority));

                                // Put authentication into SecurityContext
                                SecurityContextHolder
                                                .getContext()
                                                .setAuthentication(authentication);

                                System.out.println("AUTHENTICATION SET: true");

                                System.out.println(
                                                "FINAL AUTH: "
                                                                + SecurityContextHolder
                                                                                .getContext()
                                                                                .getAuthentication());
                        }

                } catch (Exception e) {

                        System.out.println(
                                        "JWT AUTHENTICATION ERROR: "
                                                        + e.getClass().getSimpleName());

                        System.out.println(
                                        "JWT ERROR MESSAGE: "
                                                        + e.getMessage());

                        SecurityContextHolder.clearContext();
                }

                // Continue request
                filterChain.doFilter(request, response);
        }
}