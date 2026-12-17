
package com.hospital.management.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.hospital.management.entity.LaboratoryTest;
import com.hospital.management.service.LaboratoryTestService;

@RestController
@RequestMapping("/api/laboratory-tests")
@CrossOrigin(origins = "http://localhost:4200")
public class LaboratoryTestController {

    private final LaboratoryTestService laboratoryTestService;

    public LaboratoryTestController(
            LaboratoryTestService laboratoryTestService) {
        this.laboratoryTestService = laboratoryTestService;
    }

    @PostMapping
    public LaboratoryTest addTest(
            @RequestBody LaboratoryTest test) {
        return laboratoryTestService.saveTest(test);
    }

    @GetMapping
    public List<LaboratoryTest> getAllTests() {
        return laboratoryTestService.getAllTests();
    }

    @GetMapping("/{id}")
    public LaboratoryTest getTestById(@PathVariable Long id) {
        return laboratoryTestService.getTestById(id)
                .orElseThrow(() ->
                    new RuntimeException("Laboratory test not found"));
    }

    @PutMapping("/{id}")
    public LaboratoryTest updateTest(
            @PathVariable Long id,
            @RequestBody LaboratoryTest test) {

        LaboratoryTest existingTest =
                laboratoryTestService.getTestById(id)
                .orElseThrow(() ->
                    new RuntimeException("Laboratory test not found"));

        existingTest.setTestName(test.getTestName());
        existingTest.setTestType(test.getTestType());
        existingTest.setPatientName(test.getPatientName());
        existingTest.setTestDate(test.getTestDate());
        existingTest.setTestResult(test.getTestResult());
        existingTest.setStatus(test.getStatus());

        return laboratoryTestService.saveTest(existingTest);
    }

    @DeleteMapping("/{id}")
    public String deleteTest(@PathVariable Long id) {
        laboratoryTestService.deleteTest(id);
        return "Laboratory test deleted successfully!";
    }
}
