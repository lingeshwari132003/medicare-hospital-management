package com.hospital.management.service;

import com.hospital.management.entity.MedicalRecord;
import com.hospital.management.repository.MedicalRecordRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicalRecordService {

    private final MedicalRecordRepository medicalRecordRepository;

    public MedicalRecordService(MedicalRecordRepository medicalRecordRepository) {
        this.medicalRecordRepository = medicalRecordRepository;
    }

    public MedicalRecord saveRecord(MedicalRecord record) {
        return medicalRecordRepository.save(record);
    }

    public List<MedicalRecord> getAllRecords() {
        return medicalRecordRepository.findAll();
    }

    public Optional<MedicalRecord> getRecordById(Long id) {
        return medicalRecordRepository.findById(id);
    }

    public MedicalRecord updateRecord(Long id, MedicalRecord updatedRecord) {
        MedicalRecord existingRecord = medicalRecordRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Medical record not found"));

        existingRecord.setPatientName(updatedRecord.getPatientName());
        existingRecord.setDoctorName(updatedRecord.getDoctorName());
        existingRecord.setDiagnosis(updatedRecord.getDiagnosis());
        existingRecord.setTreatment(updatedRecord.getTreatment());
        existingRecord.setPrescription(updatedRecord.getPrescription());
        existingRecord.setRecordDate(updatedRecord.getRecordDate());
        existingRecord.setNotes(updatedRecord.getNotes());

        return medicalRecordRepository.save(existingRecord);
    }

    public void deleteRecord(Long id) {
        medicalRecordRepository.deleteById(id);
    }
}