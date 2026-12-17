import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService, Doctor } from '../../services/doctor.service';

@Component({
  selector: 'app-doctor-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctor-management.html',
  styleUrl: './doctor-management.css'
})
export class DoctorManagement implements OnInit {

  doctors: Doctor[] = [];

  editingDoctorId: number | null = null;

  doctor: Doctor = this.emptyDoctor();

  message = '';

  constructor(private doctorService: DoctorService) {}

  ngOnInit(): void {
    this.loadDoctors();
  }

  emptyDoctor(): Doctor {
    return {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      specialization: '',
      qualification: '',
      experienceYears: 0,
      consultationFee: 0
    };
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: () => {
        this.message = 'Unable to load doctors.';
      }
    });
  }

  saveDoctor(): void {

    if (this.editingDoctorId !== null) {

      this.doctorService.updateDoctor(
        this.editingDoctorId,
        this.doctor
      ).subscribe({
        next: () => {
          this.message = 'Doctor updated successfully!';
          this.resetForm();
          this.loadDoctors();
        },
        error: () => {
          this.message = 'Unable to update doctor.';
        }
      });

    } else {

      this.doctorService.addDoctor(this.doctor).subscribe({
        next: () => {
          this.message = 'Doctor registered successfully!';
          this.resetForm();
          this.loadDoctors();
        },
        error: () => {
          this.message = 'Unable to register doctor.';
        }
      });

    }
  }

  editDoctor(doctor: Doctor): void {
    this.editingDoctorId = doctor.doctorId!;
    this.doctor = { ...doctor };
    this.message = 'Editing doctor ID: ' + doctor.doctorId;
  }

  deleteDoctor(id: number): void {

    if (!confirm('Are you sure you want to delete this doctor?')) {
      return;
    }

    this.doctorService.deleteDoctor(id).subscribe({
      next: () => {
        this.message = 'Doctor deleted successfully!';
        this.loadDoctors();
      },
      error: () => {
        this.message = 'Unable to delete doctor.';
      }
    });
  }

  resetForm(): void {
    this.doctor = this.emptyDoctor();
    this.editingDoctorId = null;
  }
}