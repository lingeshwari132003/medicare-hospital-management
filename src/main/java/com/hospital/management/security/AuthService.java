
package com.hospital.management.security;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import com.hospital.management.entity.SystemUser;
import com.hospital.management.repository.SystemUserRepository;

@Service
public class AuthService {

    private final AuthenticationManager authenticationManager;
    private final SystemUserRepository userRepository;
    private final JwtService jwtService;

    public AuthService(
            AuthenticationManager authenticationManager,
            SystemUserRepository userRepository,
            JwtService jwtService) {

        this.authenticationManager = authenticationManager;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getUsername(),
                                request.getPassword()
                        )
                );

        SystemUser systemUser = userRepository
                .findByUsername(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        String role = systemUser.getRole();

        String token = jwtService.generateToken(
                systemUser.getUsername(),
                role
        );

        return new LoginResponse(
                token,
                systemUser.getUsername(),
                role,
                "Login successful!"
        );
    }
}
