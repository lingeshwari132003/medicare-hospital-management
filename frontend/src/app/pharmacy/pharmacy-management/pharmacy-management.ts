
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  MedicineService,
  Medicine
} from '../../services/medicine.service';

@Component({
  selector: 'app-pharmacy-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pharmacy-management.html',
  styleUrl: './pharmacy-management.css'
})
export class PharmacyManagement implements OnInit {

  medicines: Medicine[] = [];

  medicine: Medicine = this.createEmptyMedicine();

  isEditMode = false;
  editMedicineId: number | null = null;

  message = '';
  messageType = '';

  constructor(private medicineService: MedicineService) {}

  ngOnInit(): void {
    this.loadMedicines();
  }

  createEmptyMedicine(): Medicine {
    return {
      medicineName: '',
      medicineType: '',
      manufacturer: '',
      stockQuantity: 0,
      price: 0,
      expiryDate: ''
    };
  }

  loadMedicines(): void {
    this.medicineService.getMedicines().subscribe({
      next: (data) => {
        this.medicines = data;
      },
      error: () => {
        this.showMessage('Unable to load medicines.', 'error');
      }
    });
  }

  saveMedicine(): void {

    if (
      !this.medicine.medicineName.trim() ||
      !this.medicine.medicineType.trim() ||
      !this.medicine.manufacturer.trim() ||
      !this.medicine.expiryDate
    ) {
      this.showMessage('Please fill all required fields.', 'error');
      return;
    }

    if (
      this.medicine.stockQuantity < 0 ||
      this.medicine.price < 0
    ) {
      this.showMessage('Stock and price cannot be negative.', 'error');
      return;
    }

    if (this.isEditMode && this.editMedicineId !== null) {

      this.medicineService.updateMedicine(
        this.editMedicineId,
        this.medicine
      ).subscribe({
        next: () => {
          this.showMessage('Medicine updated successfully!', 'success');
          this.loadMedicines();
          this.cancelEdit();
        },
        error: () => {
          this.showMessage('Unable to update medicine.', 'error');
        }
      });

    } else {

      this.medicineService.addMedicine(this.medicine).subscribe({
        next: () => {
          this.showMessage('Medicine added successfully!', 'success');
          this.loadMedicines();
          this.resetForm();
        },
        error: () => {
          this.showMessage('Unable to add medicine.', 'error');
        }
      });

    }
  }

  editMedicine(medicine: Medicine): void {

    this.medicine = {
      medicineName: medicine.medicineName,
      medicineType: medicine.medicineType,
      manufacturer: medicine.manufacturer,
      stockQuantity: medicine.stockQuantity,
      price: medicine.price,
      expiryDate: medicine.expiryDate
    };

    this.isEditMode = true;
    this.editMedicineId = medicine.medicineId!;

    this.message = 'Editing medicine details.';
    this.messageType = 'success';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.editMedicineId = null;
    this.resetForm();
  }

  resetForm(): void {
    this.medicine = this.createEmptyMedicine();
  }

  deleteMedicine(id: number): void {

    if (confirm('Are you sure you want to delete this medicine?')) {

      this.medicineService.deleteMedicine(id).subscribe({
        next: () => {
          this.showMessage('Medicine deleted successfully!', 'success');
          this.loadMedicines();
        },
        error: () => {
          this.showMessage('Unable to delete medicine.', 'error');
        }
      });

    }
  }

  showMessage(message: string, type: string): void {
    this.message = message;
    this.messageType = type;
  }
}
