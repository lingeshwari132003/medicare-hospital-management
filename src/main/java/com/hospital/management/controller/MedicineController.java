package com.hospital.management.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.hospital.management.entity.Medicine;
import com.hospital.management.service.MedicineService;

@RestController
@RequestMapping("/api/medicines")
@CrossOrigin(origins = "http://localhost:4200")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    // Add medicine
    @PostMapping
    public Medicine addMedicine(@RequestBody Medicine medicine) {
        return medicineService.saveMedicine(medicine);
    }

    // Get all medicines
    @GetMapping
    public List<Medicine> getAllMedicines() {
        return medicineService.getAllMedicines();
    }

    // Get medicine by ID
    @GetMapping("/{id}")
    public Medicine getMedicineById(@PathVariable Long id) {
        return medicineService.getMedicineById(id)
                .orElseThrow(() -> new RuntimeException("Medicine not found"));
    }

    // Update medicine
    @PutMapping("/{id}")
    public Medicine updateMedicine(
            @PathVariable Long id,
            @RequestBody Medicine medicine) {

        Medicine existingMedicine = medicineService.getMedicineById(id)
                .orElseThrow(() -> new RuntimeException("Medicine not found"));

        existingMedicine.setMedicineName(medicine.getMedicineName());
        existingMedicine.setMedicineType(medicine.getMedicineType());
        existingMedicine.setManufacturer(medicine.getManufacturer());
        existingMedicine.setStockQuantity(medicine.getStockQuantity());
        existingMedicine.setPrice(medicine.getPrice());
        existingMedicine.setExpiryDate(medicine.getExpiryDate());

        return medicineService.saveMedicine(existingMedicine);
    }

    // Delete medicine
    @DeleteMapping("/{id}")
    public String deleteMedicine(@PathVariable Long id) {
        medicineService.deleteMedicine(id);
        return "Medicine deleted successfully!";
    }
}
