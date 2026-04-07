import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  cedula: string = '';
  password: string = '';
  confirmPassword: string = '';

  errorMessage: string = '';
  successMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.name.trim()) {
      this.errorMessage = 'El nombre es obligatorio';
      return;
    }

    if (!this.email.trim()) {
      this.errorMessage = 'El correo es obligatorio';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) {
      this.errorMessage = 'Ingresa un correo válido';
      return;
    }

    if (!this.cedula.trim()) {
      this.errorMessage = 'La cédula es obligatoria';
      return;
    }

    if (!/^[0-9]+$/.test(this.cedula)) {
      this.errorMessage = 'La cédula solo puede contener números';
      return;
    }

    if (this.cedula.length < 8 || this.cedula.length > 13) {
      this.errorMessage = 'La cédula debe tener entre 8 y 13 dígitos';
      return;
    }

    if (!this.password.trim()) {
      this.errorMessage = 'La contraseña es obligatoria';
      return;
    }

    if (this.password.length < 4) {
      this.errorMessage = 'La contraseña debe tener al menos 4 caracteres';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden';
      return;
    }

    this.loading = true;

    this.authService.register({
      name: this.name,
      email: this.email,
      cedula: this.cedula,
      password: this.password
    }).subscribe({
      next: () => {
        this.loading = false;
        this.successMessage = 'Usuario registrado correctamente';

        setTimeout(() => {
          this.router.navigate(['/']);
        }, 1200);
      },
      error: (error) => {
        this.loading = false;

        if (error.error?.message) {
          this.errorMessage = error.error.message;
        } else {
          this.errorMessage = 'Ocurrió un error al registrarse';
        }
      }
    });
  }

  goToLogin(): void {
    this.router.navigate(['/']);
  }
}