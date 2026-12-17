package com.hospital.management.controller;

import com.hospital.management.entity.Appointment;
import com.hospital.management.entity.Patient;
import com.hospital.management.entity.Doctor;
import com.hospital.management.service.AppointmentService;
import com.hospital.management.repository.PatientRepository;
import com.hospital.management.repository.DoctorRepository;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:4200")
public class AppointmentController {

private final AppointmentService appointmentService;
private final PatientRepository patientRepository;
private final DoctorRepository doctorRepository;

public AppointmentController(
AppointmentService appointmentService,
PatientRepository patientRepository,
DoctorRepository doctorRepository) {
this.appointmentService = appointmentService;
this.patientRepository = patientRepository;
this.doctorRepository = doctorRepository;
}

@PostMapping
public Appointment addAppointment(@RequestBody Appointment appointment) {
Long patientId = appointment.getPatient().getPatientId();
Long doctorId = appointment.getDoctor().getDoctorId();

Patient patient = patientRepository.findById(patientId)
.orElseThrow(() -> new RuntimeException("Patient not found"));

Doctor doctor = doctorRepository.findById(doctorId)
.orElseThrow(() -> new RuntimeException("Doctor not found"));

appointment.setPatient(patient);
appointment.setDoctor(doctor);

return appointmentService.saveAppointment(appointment);
}

@GetMapping
public List<Appointment> getAllAppointments() {
return appointmentService.getAllAppointments();
}

@GetMapping("/{id}")
public Appointment getAppointmentById(@PathVariable Long id) {
return appointmentService.getAppointmentById(id)
.orElseThrow(() -> new RuntimeException("Appointment not found"));
}

@PutMapping("/{id}")
public Appointment updateAppointment(
@PathVariable Long id,
@RequestBody Appointment updatedAppointment) {

Appointment existingAppointment = appointmentService
.getAppointmentById(id)
.orElseThrow(() -> new RuntimeException("Appointment not found"));

Long patientId = updatedAppointment.getPatient().getPatientId();
Long doctorId = updatedAppointment.getDoctor().getDoctorId();

Patient patient = patientRepository.findById(patientId)
.orElseThrow(() -> new RuntimeException("Patient not found"));

Doctor doctor = doctorRepository.findById(doctorId)
.orElseThrow(() -> new RuntimeException("Doctor not found"));

existingAppointment.setPatient(patient);
existingAppointment.setDoctor(doctor);
existingAppointment.setAppointmentDate(updatedAppointment.getAppointmentDate());
existingAppointment.setAppointmentTime(updatedAppointment.getAppointmentTime());
existingAppointment.setReason(updatedAppointment.getReason());

return appointmentService.saveAppointment(existingAppointment);
}

@DeleteMapping("/{id}")
public String deleteAppointment(@PathVariable Long id) {
appointmentService.deleteAppointment(id);
return "Appointment deleted successfully!";
}
}