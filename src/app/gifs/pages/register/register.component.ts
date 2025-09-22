import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@gifs/services/auth.service';
import {FormsModule} from '@angular/forms'

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  imports: [CommonModule, FormsModule,RouterLink]
})
export class RegisterComponent {
  username: string = '';
  password: string = '';
  confirmPassword: string = '';
  email: string = '';
  error: string = '';
  success: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    this.error = '';
    this.success = '';
    this.isLoading = true;

    if (
      !this.username ||
      !this.password ||
      !this.confirmPassword ||
      !this.email
    ) {
      this.error = 'Todos los campos son obligatorios';
      this.isLoading = false;
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.error = 'Las contraseñas no coinciden';
      this.isLoading = false;
      return;
    }

    if (this.password.length < 6) {
      this.error = 'La contraseña debe tener al menos 6 caracteres';
      this.isLoading = false;
      return;
    }

    if (!this.isValidEmail(this.email)) {
      this.error = 'El formato del email no es válido';
      this.isLoading = false;
      return;
    }

    this.authService
      .register(this.username, this.password, this.email)
      .subscribe({
        next: (res) => {
          this.isLoading = false;
          if (res.success) {
            this.success = 'Usuario registrado correctamente';
            setTimeout(() => this.router.navigate(['/login']), 2000);
          } else {
            this.error = res.message || 'Error en el registro';
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.error = this.getErrorMessage(error);
        },
      });
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private getErrorMessage(error: any): string {
    if (error.status === 409) {
      return 'El usuario o email ya existe';
    } else if (error.status === 400) {
      return 'Datos de registro inválidos';
    } else if (error.status === 0) {
      return 'Error de conexión con el servidor';
    } else {
      return 'Error en el registro. Intente nuevamente.';
    }
  }
}
