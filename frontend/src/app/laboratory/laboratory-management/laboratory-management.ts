
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  LaboratoryService,
  LaboratoryTest
} from '../../services/laboratory.service';

@Component({
  selector: 'app-laboratory-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './laboratory-management.html',
  styleUrl: './laboratory-management.css'
})
export class LaboratoryManagement implements OnInit {

  tests: LaboratoryTest[] = [];

  test: LaboratoryTest = this.createEmptyTest();

  isEditMode = false;
  editTestId: number | null = null;

  message = '';
  messageType = '';

  constructor(private laboratoryService: LaboratoryService) {}

  ngOnInit(): void {
    this.loadTests();
  }

  createEmptyTest(): LaboratoryTest {
    return {
      testName: '',
      testType: '',
      patientName: '',
      testDate: '',
      testResult: '',
      status: 'Pending'
    };
  }

  loadTests(): void {
    this.laboratoryService.getTests().subscribe({
      next: (data) => {
        this.tests = data;
      },
      error: () => {
        this.showMessage('Unable to load laboratory tests.', 'error');
      }
    });
  }

  saveTest(): void {

    if (
      !this.test.testName.trim() ||
      !this.test.testType.trim() ||
      !this.test.patientName.trim() ||
      !this.test.testDate
    ) {
      this.showMessage('Please fill all required fields.', 'error');
      return;
    }

    if (this.isEditMode && this.editTestId !== null) {

      this.laboratoryService.updateTest(
        this.editTestId,
        this.test
      ).subscribe({
        next: () => {
          this.showMessage('Laboratory test updated successfully!', 'success');
          this.loadTests();
          this.cancelEdit();
        },
        error: () => {
          this.showMessage('Unable to update laboratory test.', 'error');
        }
      });

    } else {

      this.laboratoryService.addTest(this.test).subscribe({
        next: () => {
          this.showMessage('Laboratory test added successfully!', 'success');
          this.loadTests();
          this.resetForm();
        },
        error: () => {
          this.showMessage('Unable to add laboratory test.', 'error');
        }
      });

    }
  }

  editTest(test: LaboratoryTest): void {

    this.test = {
      testName: test.testName,
      testType: test.testType,
      patientName: test.patientName,
      testDate: test.testDate,
      testResult: test.testResult,
      status: test.status
    };

    this.isEditMode = true;
    this.editTestId = test.testId!;

    this.message = 'Editing laboratory test details.';
    this.messageType = 'success';

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.editTestId = null;
    this.resetForm();
  }

  resetForm(): void {
    this.test = this.createEmptyTest();
  }

  deleteTest(id: number): void {

    if (confirm('Are you sure you want to delete this laboratory test?')) {

      this.laboratoryService.deleteTest(id).subscribe({
        next: () => {
          this.showMessage('Laboratory test deleted successfully!', 'success');
          this.loadTests();
        },
        error: () => {
          this.showMessage('Unable to delete laboratory test.', 'error');
        }
      });

    }
  }

  showMessage(message: string, type: string): void {
    this.message = message;
    this.messageType = type;
  }
}
