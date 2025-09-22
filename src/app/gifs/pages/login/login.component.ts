import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@gifs/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  imports: [CommonModule, FormsModule, RouterLink],
})
export class LoginComponent {
  username: string = '';
  password: string = '';
  error: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.error = '';
    this.isLoading = true;

    if (!this.username || !this.password) {
      this.error = 'Usuario y contraseña son obligatorios';
      this.isLoading = false;
      return;
    }

    this.authService.login(this.username, this.password).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.router.navigate(['/']);
        } else {
          this.error = res.message || 'Error en el login';
        }
      },
      error: (error) => {
        this.isLoading = false;
        this.error = this.getErrorMessage(error);
      },
    });
  }

  private getErrorMessage(error: any): string {
    if (error.status === 401) {
      return 'Usuario o contraseña incorrectos';
    } else if (error.status === 400) {
      return 'Datos de login inválidos';
    } else if (error.status === 0) {
      return 'Error de conexión con el servidor';
    } else {
      return 'Error en el login. Intente nuevamente.';
    }
  }

  fillDemoCredentials() {
    this.username = 'admin';
    this.password = 'admin123';
  }
}
