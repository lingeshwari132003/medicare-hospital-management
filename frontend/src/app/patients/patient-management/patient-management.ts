
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService, Patient } from '../../services/patient.service';

@Component({
  selector: 'app-patient-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patient-management.html',
  styleUrl: './patient-management.css'
})
export class PatientManagement implements OnInit {

  patients: Patient[] = [];
  editingPatientId: number | null = null;

  patient: Patient = this.emptyPatient();

  message = '';

  constructor(private patientService: PatientService) {}

  ngOnInit(): void {
    this.loadPatients();
  }

  emptyPatient(): Patient {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      dateOfBirth: '',
      gender: '',
      address: '',
      bloodGroup: ''
    };
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: () => {
        this.message = 'Unable to load patients. Check backend connection.';
      }
    });
  }

  savePatient(): void {
    if (this.editingPatientId !== null) {
      this.patientService.updatePatient(
        this.editingPatientId,
        this.patient
      ).subscribe({
        next: () => {
          this.message = 'Patient updated successfully!';
          this.resetForm();
          this.loadPatients();
        },
        error: () => {
          this.message = 'Unable to update patient.';
        }
      });
    } else {
      this.patientService.addPatient(this.patient).subscribe({
        next: () => {
          this.message = 'Patient registered successfully!';
          this.resetForm();
          this.loadPatients();
        },
        error: () => {
          this.message = 'Unable to register patient.';
        }
      });
    }
  }

  editPatient(patient: Patient): void {
    this.editingPatientId = patient.patientId!;
    this.patient = { ...patient };
    this.message = 'Editing patient ID: ' + patient.patientId;
  }

  deletePatient(id: number): void {
    if (!confirm('Are you sure you want to delete this patient?')) {
      return;
    }

    this.patientService.deletePatient(id).subscribe({
      next: () => {
        this.message = 'Patient deleted successfully!';
        this.loadPatients();
      },
      error: () => {
        this.message = 'Unable to delete patient.';
      }
    });
  }

  resetForm(): void {
    this.patient = this.emptyPatient();
    this.editingPatientId = null;
  }
}
