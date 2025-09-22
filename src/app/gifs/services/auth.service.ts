import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { environment } from '@enviroments/environment';
import { Observable, tap, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginUrl = `${environment.apiUrl}/login.php`;
  private registerUrl = `${environment.apiUrl}/register.php`;

  constructor(private http: HttpClient, private router: Router) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(this.loginUrl, { username, password }).pipe(
      tap((res) => {
        if (res.success) {
          sessionStorage.setItem('user', JSON.stringify(res.user));
          sessionStorage.setItem('authToken', 'true');
        }
      }),
      catchError(this.handleError)
    );
  }

  register(username: string, password: string, email: string): Observable<any> {
    return this.http
      .post<any>(this.registerUrl, { username, password, email })
      .pipe(catchError(this.handleError));
  }
  logout() {
    sessionStorage.removeItem('user');
    sessionStorage.removeItem('authToken');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const user = sessionStorage.getItem('user');
    const token = sessionStorage.getItem('authToken');
    return !!(user && token);
  }

  getUser() {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'Error desconocido';

    if (error.error instanceof ErrorEvent) {
      // Error del cliente
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Error del servidor
      errorMessage =
        error.error?.message || error.message || `Error ${error.status}`;
    }

    return throwError(() => ({
      status: error.status,
      message: errorMessage,
    }));
  }
}
