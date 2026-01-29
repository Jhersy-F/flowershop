import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { jwtDecode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private apiUrl = 'http://localhost:3000';
  
  currentUser = signal<any>(null);

  constructor() {
    this.loadUserFromToken();
  }

  login(credentials: any) {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        this.saveToken(response.access_token);
      })
    );
  }

  saveToken(token: string) {
    localStorage.setItem('access_token', token);
    this.loadUserFromToken();
  }

  register(data: any) {
    return this.http.post<any>(`${this.apiUrl}/auth/register`, data);
  }

  logout() {
    localStorage.removeItem('access_token');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getToken() {
    return localStorage.getItem('access_token');
  }

  private loadUserFromToken() {
    const token = this.getToken();
    if (token) {
      try {
        const decoded: any = jwtDecode(token);
        // We probably also want the full user profile if possible, but decoded has basic info
        this.currentUser.set({
            ...decoded,
            id: decoded.sub || decoded.userId
        }); 
      } catch (e) {
        this.logout();
      }
    }
  }

  hasRole(role: string): boolean {
    const user = this.currentUser();
    return user && user.role === role;
  }
}
