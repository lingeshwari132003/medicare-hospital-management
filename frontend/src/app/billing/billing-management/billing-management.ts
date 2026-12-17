
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { BillingService, Billing } from '../../services/billing.service';
import { PatientService, Patient } from '../../services/patient.service';

@Component({
  selector: 'app-billing-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './billing-management.html',
  styleUrl: './billing-management.css'
})
export class BillingManagement implements OnInit {

  billings: Billing[] = [];
  patients: Patient[] = [];

  billing: Billing = this.createEmptyBilling();

  message = '';
  messageType = '';

  isEditMode = false;
  editBillingId: number | null = null;

  constructor(
    private billingService: BillingService,
    private patientService: PatientService
  ) {}

  ngOnInit(): void {
    this.loadPatients();
    this.loadBillings();
  }

  createEmptyBilling(): Billing {
    return {
      patient: {
        patientId: 0
      },
      billingDate: new Date().toISOString().split('T')[0],
      consultationFee: 0,
      medicineCharges: 0,
      laboratoryCharges: 0,
      totalAmount: 0,
      paymentStatus: 'PENDING'
    };
  }

  loadPatients(): void {
    this.patientService.getPatients().subscribe({
      next: (data) => {
        this.patients = data;
      },
      error: (error) => {
        console.error('Error loading patients', error);
      }
    });
  }

  loadBillings(): void {
    this.billingService.getBillings().subscribe({
      next: (data) => {
        this.billings = data;
      },
      error: (error) => {
        console.error('Error loading billings', error);
      }
    });
  }

  calculateTotal(): void {
    this.billing.totalAmount =
      Number(this.billing.consultationFee) +
      Number(this.billing.medicineCharges) +
      Number(this.billing.laboratoryCharges);
  }

  saveBilling(): void {

    if (this.billing.patient.patientId === 0) {
      this.showMessage('Please select a patient.', 'error');
      return;
    }

    if (
      this.billing.consultationFee < 0 ||
      this.billing.medicineCharges < 0 ||
      this.billing.laboratoryCharges < 0
    ) {
      this.showMessage('Charges cannot be negative.', 'error');
      return;
    }

    this.calculateTotal();

    if (this.isEditMode && this.editBillingId !== null) {

      this.billingService.updateBilling(
        this.editBillingId,
        this.billing
      ).subscribe({

        next: () => {
          this.showMessage('Bill updated successfully!', 'success');
          this.loadBillings();
          this.cancelEdit();
        },

        error: (error) => {
          console.error('Update Error:', error);

          this.showMessage(
            'Unable to update bill. Please try again.',
            'error'
          );
        }

      });

    } else {

      this.billingService.addBilling(this.billing).subscribe({

        next: () => {
          this.showMessage('Bill generated successfully!', 'success');
          this.loadBillings();
          this.billing = this.createEmptyBilling();
        },

        error: (error) => {
          console.error('Billing Error:', error);

          this.showMessage(
            'Unable to generate bill. Please try again.',
            'error'
          );
        }

      });

    }
  }

  editBilling(b: Billing): void {

    this.isEditMode = true;
    this.editBillingId = b.billingId!;

    this.billing = {
      billingId: b.billingId,
      patient: {
        patientId: b.patient.patientId,
        firstName: b.patient.firstName,
        lastName: b.patient.lastName
      },
      billingDate: b.billingDate,
      consultationFee: b.consultationFee,
      medicineCharges: b.medicineCharges,
      laboratoryCharges: b.laboratoryCharges,
      totalAmount: b.totalAmount,
      paymentStatus: b.paymentStatus
    };

    this.showMessage('You are editing Bill ID: ' + b.billingId, 'success');

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.editBillingId = null;
    this.billing = this.createEmptyBilling();
  }

  deleteBilling(id: number): void {

    const confirmDelete = confirm(
      'Are you sure you want to delete this bill?'
    );

    if (!confirmDelete) {
      return;
    }

    this.billingService.deleteBilling(id).subscribe({

      next: () => {
        this.showMessage('Bill deleted successfully!', 'success');
        this.loadBillings();
      },

      error: (error) => {
        console.error('Delete Error:', error);

        this.showMessage(
          'Unable to delete bill.',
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
