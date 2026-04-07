import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  cedula: string = '';
  password: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.cedula.trim()) {
      this.errorMessage = 'La cédula es obligatoria';
      return;
    }

    if (!/^[0-9]+$/.test(this.cedula)) {
      this.errorMessage = 'La cédula solo puede contener números';
      return;
    }

    if (this.cedula.length < 9 || this.cedula.length > 12) {
      this.errorMessage = 'La cédula debe tener entre 9 y 12 dígitos';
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

    this.loading = true;

    this.authService.login(this.cedula, this.password).subscribe({
      next: (response) => {
        this.loading = false;

        if (response.role === 'ADMIN') {
          this.router.navigate(['/dashboard']);
        } else {
          this.router.navigate(['/usuario']);
        }
      },
      error: (error) => {
        this.loading = false;

        if (error.error?.message) {
          this.errorMessage = error.error.message;
        } else if (error.status === 401) {
          this.errorMessage = 'Credenciales incorrectas';
        } else {
          this.errorMessage = 'Ocurrió un error al iniciar sesión';
        }
      }
    });
  }
}