
package com.hospital.management.service;

import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

import com.hospital.management.entity.Medicine;
import com.hospital.management.repository.MedicineRepository;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;

    public MedicineService(MedicineRepository medicineRepository) {
        this.medicineRepository = medicineRepository;
    }

    public Medicine saveMedicine(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    public Optional<Medicine> getMedicineById(Long id) {
        return medicineRepository.findById(id);
    }

    public void deleteMedicine(Long id) {
        medicineRepository.deleteById(id);
    }
}
