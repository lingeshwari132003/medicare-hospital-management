
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { UserService, SystemUser } from '../../services/user.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement implements OnInit {

  users: SystemUser[] = [];

  user: SystemUser = this.emptyUser();

  isEditing = false;
  editingId: number | null = null;

  message = '';
  messageType = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  emptyUser(): SystemUser {
    return {
      fullName: '',
      username: '',
      email: '',
      password: '',
      role: '',
      status: 'Active'
    };
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
      },
      error: () => {
        this.showMessage('Unable to load users.', 'error');
      }
    });
  }

  saveUser(): void {

    if (!this.user.fullName || !this.user.username ||
        !this.user.email || !this.user.role ||
        (!this.isEditing && !this.user.password)) {
      this.showMessage('Please fill all required fields.', 'error');
      return;
    }

    if (this.isEditing && this.editingId !== null) {

      this.userService.updateUser(this.editingId, this.user).subscribe({
        next: () => {
          this.showMessage('User updated successfully!', 'success');
          this.resetForm();
          this.loadUsers();
        },
        error: () => {
          this.showMessage('Unable to update user.', 'error');
        }
      });

    } else {

      this.userService.addUser(this.user).subscribe({
        next: () => {
          this.showMessage('User added successfully!', 'success');
          this.resetForm();
          this.loadUsers();
        },
        error: (error) => {
          this.showMessage(
            error.error?.message || 'Unable to add user.',
            'error'
          );
        }
      });
    }
  }

  editUser(selectedUser: SystemUser): void {

    this.isEditing = true;
    this.editingId = selectedUser.userId!;

    this.user = {
      ...selectedUser,
      password: ''
    };
  }

  deleteUser(id: number): void {

    if (confirm('Are you sure you want to delete this user?')) {

      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.showMessage('User deleted successfully!', 'success');
          this.loadUsers();
        },
        error: () => {
          this.showMessage('Unable to delete user.', 'error');
        }
      });
    }
  }

  resetForm(): void {
    this.user = this.emptyUser();
    this.isEditing = false;
    this.editingId = null;
  }

  showMessage(message: string, type: string): void {
    this.message = message;
    this.messageType = type;
  }
}
