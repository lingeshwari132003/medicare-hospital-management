
package com.hospital.management.security;

import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.hospital.management.entity.SystemUser;
import com.hospital.management.repository.SystemUserRepository;

@Service
public class CustomUserDetailsService implements UserDetailsService {

    private final SystemUserRepository userRepository;

    public CustomUserDetailsService(SystemUserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String username)
            throws UsernameNotFoundException {

        SystemUser systemUser = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new UsernameNotFoundException("User not found: " + username));

        if (!"Active".equalsIgnoreCase(systemUser.getStatus())) {
            throw new UsernameNotFoundException("User account is inactive.");
        }

        return User.builder()
                .username(systemUser.getUsername())
                .password(systemUser.getPassword())
                .roles(systemUser.getRole())
                .build();
    }
}
