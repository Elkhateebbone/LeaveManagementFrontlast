import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { LoginResponse } from '../models/login-response';
import { Observable } from 'rxjs';


@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/auth`;

login(email: string, password: string) {
  return this.http.post<LoginResponse>(`${this.baseUrl}/login`, { email, password });
}
register(name: string, email: string, password: string, role: string) {
  return this.http.post(`${this.baseUrl}/register`, { name, email, password, role });
}

  saveToken(token: string) {
    localStorage.setItem('token', token);
  }

  getToken() {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
}
