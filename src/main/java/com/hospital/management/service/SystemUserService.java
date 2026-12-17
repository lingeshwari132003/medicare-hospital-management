
package com.hospital.management.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.hospital.management.entity.SystemUser;
import com.hospital.management.repository.SystemUserRepository;

@Service
public class SystemUserService {

    private final SystemUserRepository repository;
    private final PasswordEncoder passwordEncoder;

    public SystemUserService(
            SystemUserRepository repository,
            PasswordEncoder passwordEncoder) {
        this.repository = repository;
        this.passwordEncoder = passwordEncoder;
    }

    public SystemUser addUser(SystemUser user) {

        if (repository.existsByUsername(user.getUsername())) {
            throw new RuntimeException("Username already exists!");
        }

        if (repository.existsByEmail(user.getEmail())) {
            throw new RuntimeException("Email already exists!");
        }

        user.setPassword(passwordEncoder.encode(user.getPassword()));

        return repository.save(user);
    }

    public List<SystemUser> getAllUsers() {
        return repository.findAll();
    }

    public SystemUser getUserById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found!"));
    }

    public SystemUser updateUser(Long id, SystemUser updatedUser) {

        SystemUser user = getUserById(id);

        user.setFullName(updatedUser.getFullName());
        user.setUsername(updatedUser.getUsername());
        user.setEmail(updatedUser.getEmail());
        user.setRole(updatedUser.getRole());
        user.setStatus(updatedUser.getStatus());

        if (updatedUser.getPassword() != null &&
                !updatedUser.getPassword().isBlank()) {
            user.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }

        return repository.save(user);
    }

    public void deleteUser(Long id) {
        repository.deleteById(id);
    }
}
