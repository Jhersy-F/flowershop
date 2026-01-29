import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiUrl = 'http://localhost:3000/inventory';

  getHeaders() {
    const token = this.authService.getToken();
    return {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
  }

  findAll() {
    return this.http.get<any[]>(this.apiUrl, this.getHeaders());
  }

  create(data: any) {
    return this.http.post(this.apiUrl, data, this.getHeaders());
  }

  update(id: string, data: any) {
    return this.http.patch(`${this.apiUrl}/${id}`, data, this.getHeaders());
  }

  delete(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`, this.getHeaders());
  }
}
