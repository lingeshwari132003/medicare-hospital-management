
import { Component } from '@angular/core';

import { Login } from './login/login';
import { AuthService } from './services/auth.service';

import { PatientManagement } from './patients/patient-management/patient-management';
import { DoctorManagement } from './doctors/doctor-management/doctor-management';
import { AppointmentManagement } from './appointments/appointment-management/appointment-management';
import { BillingManagement } from './billing/billing-management/billing-management';
import { PharmacyManagement } from './pharmacy/pharmacy-management/pharmacy-management';
import { LaboratoryManagement } from './laboratory/laboratory-management/laboratory-management';
import { MedicalRecordManagement } from './medical-records/medical-record-management/medical-record-management';
import { UserManagement } from './user-management/user-management/user-management';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Login,
    PatientManagement,
    DoctorManagement,
    AppointmentManagement,
    BillingManagement,
    PharmacyManagement,
    LaboratoryManagement,
    MedicalRecordManagement,
    UserManagement
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  isLoggedIn = false;

  username = '';
  role = '';

  showPatients = false;
  showDoctors = false;
  showAppointments = false;
  showBilling = false;
  showPharmacy = false;
  showLaboratory = false;
  showMedicalRecords = false;
  showUsers = false;

  constructor(private authService: AuthService) {
    const token = this.authService.getToken();

    if (token) {
      this.isLoggedIn = true;
      this.username = localStorage.getItem('username') || '';
      this.role = this.authService.getRole() || '';
    }
  }

  handleLoginSuccess(): void {
    this.isLoggedIn = true;
    this.username = localStorage.getItem('username') || '';
    this.role = this.authService.getRole() || '';
  }

  logout(): void {
    this.authService.logout();
    this.isLoggedIn = false;
    this.username = '';
    this.role = '';
    this.resetViews();
  }

  openPatients(): void {
    this.resetViews();
    this.showPatients = true;
  }

  openDoctors(): void {
    this.resetViews();
    this.showDoctors = true;
  }

  openAppointments(): void {
    this.resetViews();
    this.showAppointments = true;
  }

  openBilling(): void {
    this.resetViews();
    this.showBilling = true;
  }

  openPharmacy(): void {
    this.resetViews();
    this.showPharmacy = true;
  }

  openLaboratory(): void {
    this.resetViews();
    this.showLaboratory = true;
  }

  openMedicalRecords(): void {
    this.resetViews();
    this.showMedicalRecords = true;
  }

  openUsers(): void {
    if (this.role !== 'Admin') {
      return;
    }

    this.resetViews();
    this.showUsers = true;
  }

  openDashboard(): void {
    this.resetViews();
  }

  resetViews(): void {
    this.showPatients = false;
    this.showDoctors = false;
    this.showAppointments = false;
    this.showBilling = false;
    this.showPharmacy = false;
    this.showLaboratory = false;
    this.showMedicalRecords = false;
    this.showUsers = false;
  }
}
