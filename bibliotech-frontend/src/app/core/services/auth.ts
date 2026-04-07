import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private apiUrl = 'http://localhost:8080/api/v1';

  constructor(private http: HttpClient) {}

  login(cedula: string, password: string): Observable<any> {

    const credentials = btoa(`${cedula}:${password}`);

    const headers = new HttpHeaders({
      Authorization: `Basic ${credentials}`,
      'Content-Type': 'application/json'
    });

    return this.http.post<any>(
      `${this.apiUrl}/auth/login`,
      {
        cedula,
        password
      },
      { headers }
    ).pipe(
      tap((response) => {
        localStorage.setItem('user', JSON.stringify(response));
        localStorage.setItem('role', response.role);
        localStorage.setItem('auth', credentials);
      })
    );
  }

  register(user: {
    name: string;
    email: string;
    cedula: string;
    password: string;
  }): Observable<any> {

    return this.http.post<any>(
      `${this.apiUrl}/auth/registro`,
      user
    );
  }

  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    localStorage.removeItem('auth');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('auth');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  getUser(): any {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}