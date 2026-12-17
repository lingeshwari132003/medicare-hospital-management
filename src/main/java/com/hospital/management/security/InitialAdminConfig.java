
package com.hospital.management.security;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.hospital.management.entity.SystemUser;
import com.hospital.management.repository.SystemUserRepository;

@Configuration
public class InitialAdminConfig {

    @Value("${app.admin.username:}")
    private String adminUsername;

    @Value("${app.admin.email:}")
    private String adminEmail;

    @Value("${app.admin.password:}")
    private String adminPassword;

    @Bean
    public CommandLineRunner createInitialAdmin(
            SystemUserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (adminUsername.isBlank()
                    || adminEmail.isBlank()
                    || adminPassword.isBlank()) {

                System.out.println(
                    "Initial Admin not configured. Skipping Admin creation."
                );
                return;
            }

            if (userRepository.existsByUsername(adminUsername)
                    || userRepository.existsByEmail(adminEmail)) {

                System.out.println(
                    "Admin username or email already exists. Skipping creation."
                );
                return;
            }

            SystemUser admin = new SystemUser();

            admin.setFullName("MediCare Administrator");
            admin.setUsername(adminUsername);
            admin.setEmail(adminEmail);
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("Admin");
            admin.setStatus("Active");

            userRepository.save(admin);

            System.out.println(
                "Initial Admin account created successfully!"
            );
        };
    }
}
