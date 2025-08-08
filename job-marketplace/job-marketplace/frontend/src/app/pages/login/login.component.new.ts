import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  showRegister = false;
  showPassword = false;
  
  loginData = {
    phone: '',
    password: ''
  };

  registerData = {
    name: '',
    email: '',
    phone: '',
    password: ''
  };
  
  loading = false;
  error = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (!this.loginData.phone.trim() || !this.loginData.password.trim()) {
      this.error = 'Please enter both email/phone and password';
      return;
    }

    this.loading = true;
    this.error = '';

    // Use the input directly as email if it contains @, otherwise use demo email
    const emailLoginData = {
      email: this.loginData.phone.includes('@') ? this.loginData.phone : 'test@example.com',
      password: this.loginData.password
    };

    this.authService.emailLogin(emailLoginData).subscribe({
      next: (response) => {
        console.log('Login successful:', response);
        this.loading = false;
        alert('Login successful! Welcome to Job Marketplace!');
        // this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Login error:', error);
        this.loading = false;
        this.error = error.error?.error || 'Login failed. Please try again.';
      }
    });
  }

  onRegister() {
    if (!this.registerData.name.trim() || !this.registerData.email.trim() || 
        !this.registerData.phone.trim() || !this.registerData.password.trim()) {
      this.error = 'Vui lòng nhập đầy đủ thông tin';
      return;
    }

    this.loading = true;
    this.error = '';

    const registerPayload = {
      name: this.registerData.name,
      email: this.registerData.email,
      phone: this.registerData.phone,
      password: this.registerData.password,
      full_name: this.registerData.name,
      firebase_uid: 'temp_' + Date.now() // Temporary UID for compatibility
    };

    this.authService.register(registerPayload).subscribe({
      next: (response) => {
        console.log('Registration successful:', response);
        this.loading = false;
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Registration error:', error);
        this.loading = false;
        this.error = error.error?.error || 'Đăng ký thất bại. Vui lòng thử lại.';
      }
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
    const passwordInput = document.getElementById('password') as HTMLInputElement;
    if (passwordInput) {
      passwordInput.type = this.showPassword ? 'text' : 'password';
    }
  }

  onForgotPassword(event: Event) {
    event.preventDefault();
    alert('Forgotten password feature will be implemented later.');
  }

  showRegisterForm() {
    this.showRegister = true;
    this.error = '';
  }

  fillDemoCredentials() {
    this.loginData.phone = 'test@example.com';
    this.loginData.password = 'testpassword';
  }

  fillAdminCredentials() {
    this.loginData.phone = 'admin@jobmarket.com';
    this.loginData.password = 'password123';
  }
}
