
package com.hospital.management.service;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

import com.hospital.management.entity.LaboratoryTest;
import com.hospital.management.repository.LaboratoryTestRepository;

@Service
public class LaboratoryTestService {

    private final LaboratoryTestRepository laboratoryTestRepository;

    public LaboratoryTestService(
            LaboratoryTestRepository laboratoryTestRepository) {
        this.laboratoryTestRepository = laboratoryTestRepository;
    }

    public LaboratoryTest saveTest(LaboratoryTest test) {
        return laboratoryTestRepository.save(test);
    }

    public List<LaboratoryTest> getAllTests() {
        return laboratoryTestRepository.findAll();
    }

    public Optional<LaboratoryTest> getTestById(Long id) {
        return laboratoryTestRepository.findById(id);
    }

    public void deleteTest(Long id) {
        laboratoryTestRepository.deleteById(id);
    }
}
