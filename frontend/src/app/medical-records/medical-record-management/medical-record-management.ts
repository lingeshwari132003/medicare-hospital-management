
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  MedicalRecord,
  MedicalRecordService
} from '../../services/medical-record.service';

@Component({
  selector: 'app-medical-record-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './medical-record-management.html',
  styleUrl: './medical-record-management.css'
})
export class MedicalRecordManagement implements OnInit {

  records: MedicalRecord[] = [];

  record: MedicalRecord = this.emptyRecord();

  isEditing = false;
  editingId: number | null = null;

  message = '';
  messageType = '';

  constructor(private medicalRecordService: MedicalRecordService) {}

  ngOnInit(): void {
    this.loadRecords();
  }

  emptyRecord(): MedicalRecord {
    return {
      patientName: '',
      doctorName: '',
      diagnosis: '',
      treatment: '',
      prescription: '',
      recordDate: new Date().toISOString().split('T')[0],
      notes: ''
    };
  }

  loadRecords(): void {
    this.medicalRecordService.getRecords().subscribe({
      next: (data) => {
        this.records = data;
      },
      error: () => {
        this.message = 'Unable to load medical records.';
        this.messageType = 'error';
      }
    });
  }

  addRecord(): void {
    this.medicalRecordService.addRecord(this.record).subscribe({
      next: () => {
        this.message = 'Medical record added successfully!';
        this.messageType = 'success';
        this.resetForm();
        this.loadRecords();
      },
      error: () => {
        this.message = 'Unable to add medical record.';
        this.messageType = 'error';
      }
    });
  }

  editRecord(record: MedicalRecord): void {
    this.record = { ...record };
    this.isEditing = true;
    this.editingId = record.recordId ?? null;
    this.message = '';
  }

  updateRecord(): void {
    if (this.editingId === null) {
      return;
    }

    this.medicalRecordService.updateRecord(
      this.editingId,
      this.record
    ).subscribe({
      next: () => {
        this.message = 'Medical record updated successfully!';
        this.messageType = 'success';
        this.resetForm();
        this.loadRecords();
      },
      error: () => {
        this.message = 'Unable to update medical record.';
        this.messageType = 'error';
      }
    });
  }

  deleteRecord(id?: number): void {
    if (id === undefined) {
      return;
    }

    if (confirm('Are you sure you want to delete this medical record?')) {
      this.medicalRecordService.deleteRecord(id).subscribe({
        next: () => {
          this.message = 'Medical record deleted successfully!';
          this.messageType = 'success';
          this.loadRecords();
        },
        error: () => {
          this.message = 'Unable to delete medical record.';
          this.messageType = 'error';
        }
      });
    }
  }

  resetForm(): void {
    this.record = this.emptyRecord();
    this.isEditing = false;
    this.editingId = null;
  }

}
