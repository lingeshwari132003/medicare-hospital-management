
import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  @Output() loginSuccess = new EventEmitter<void>();

  username = '';
  password = '';
  message = '';
  isLoading = false;

  constructor(private authService: AuthService) {}

  login(): void {

    if (!this.username || !this.password) {
      this.message = 'Please enter username and password.';
      return;
    }

    this.isLoading = true;
    this.message = '';

    this.authService.login({
      username: this.username,
      password: this.password
    }).subscribe({

      next: (response) => {
        this.authService.saveSession(response);
        this.isLoading = false;
        this.loginSuccess.emit();
      },

      error: () => {
        this.message = 'Invalid username or password.';
        this.isLoading = false;
      }

    });
  }
}
