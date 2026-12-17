import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  AppointmentService,
  Appointment
} from '../../services/appointment.service';

import {
  PatientService,
  Patient
} from '../../services/patient.service';

import {
  DoctorService,
  Doctor
} from '../../services/doctor.service';

@Component({
  selector: 'app-appointment-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-management.html',
  styleUrl: './appointment-management.css'
})
export class AppointmentManagement implements OnInit {

  appointments: Appointment[] = [];
  patients: Patient[] = [];
  doctors: Doctor[] = [];

  message = '';
  messageType = '';

  editingAppointmentId: number | null = null;

  appointment: Appointment = this.emptyAppointment();

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private doctorService: DoctorService
  ) {}

  ngOnInit(): void {
    this.loadPatients();
    this.loadDoctors();
    this.loadAppointments();
  }

  emptyAppointment(): Appointment {
    return {
      patient: { patientId: 0 },
      doctor: { doctorId: 0 },
      appointmentDate: '',
      appointmentTime: '',
      reason: '',
      status: 'SCHEDULED'
    };
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: (error) => {
        console.error('Patient loading error:', error);
        this.showMessage('Unable to load patients.', 'error');
      }
    });
  }

  loadDoctors(): void {
    this.doctorService.getDoctors().subscribe({
      next: (data) => {
        this.doctors = data;
      },
      error: (error) => {
        console.error('Doctor loading error:', error);
        this.showMessage('Unable to load doctors.', 'error');
      }
    });
  }

  loadAppointments(): void {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
      },
      error: (error) => {
        console.error('Appointment loading error:', error);
        this.showMessage('Unable to load appointments.', 'error');
      }
    });
  }

  saveAppointment(): void {

    if (
      !this.appointment.patient.patientId ||
      !this.appointment.doctor.doctorId ||
      !this.appointment.appointmentDate ||
      !this.appointment.appointmentTime ||
      !this.appointment.reason.trim()
    ) {
      this.showMessage('Please fill all required fields.', 'error');
      return;
    }

    const isEditing = this.editingAppointmentId !== null;

    const request = isEditing
      ? this.appointmentService.updateAppointment(
          this.editingAppointmentId!,
          this.appointment
        )
      : this.appointmentService.addAppointment(this.appointment);

    request.subscribe({

      next: (response) => {

        console.log('Appointment saved:', response);

        this.showMessage(
          isEditing
            ? 'Appointment updated successfully!'
            : 'Appointment booked successfully!',
          'success'
        );

        alert(
          isEditing
            ? 'Appointment updated successfully!'
            : 'Appointment booked successfully!'
        );

        this.cancelEdit();
        this.loadAppointments();
      },

      error: (error) => {

        console.error('Appointment saving error:', error);

        this.showMessage(
          isEditing
            ? 'Unable to update appointment.'
            : 'Unable to book appointment.',
          'error'
        );

      }

    });
  }

  editAppointment(a: Appointment): void {

    this.editingAppointmentId = a.appointmentId!;

    this.appointment = {
      appointmentId: a.appointmentId,
      patient: {
        patientId: a.patient.patientId
      },
      doctor: {
        doctorId: a.doctor.doctorId
      },
      appointmentDate: a.appointmentDate,
      appointmentTime: a.appointmentTime,
      reason: a.reason,
      status: a.status
    };

    this.showMessage('Editing appointment ID: ' + a.appointmentId, 'success');
  }

  cancelEdit(): void {
    this.editingAppointmentId = null;
    this.appointment = this.emptyAppointment();
  }

  deleteAppointment(id: number): void {

    if (!confirm('Are you sure you want to delete this appointment?')) {
      return;
    }

    this.appointmentService.deleteAppointment(id).subscribe({

      next: () => {
        this.showMessage(
          'Appointment deleted successfully!',
          'success'
        );

        this.loadAppointments();
      },

      error: (error) => {
        console.error('Appointment deletion error:', error);

        this.showMessage(
          'Unable to delete appointment.',
          'error'
        );
      }

    });
  }

  showMessage(message: string, type: string): void {
    this.message = message;
    this.messageType = type;
  }

}