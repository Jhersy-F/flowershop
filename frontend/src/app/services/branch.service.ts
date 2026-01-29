import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';

export interface Branch {
  id?: string;
  name: string;
  address: string;
  contactNumber: string;
  createdAt?: string;
  updatedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class BranchService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/branches';
  private authService = inject(AuthService);

  getHeaders() {
    const token = this.authService.getToken();
    return {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    };
  }

  getBranches(): Observable<Branch[]> {
    return this.http.get<Branch[]>(this.apiUrl, this.getHeaders());
  }

  getBranch(id: string): Observable<Branch> {
    return this.http.get<Branch>(`${this.apiUrl}/${id}`, this.getHeaders());
  }

  createBranch(branch: Branch): Observable<Branch> {
    return this.http.post<Branch>(this.apiUrl, branch, this.getHeaders());
  }

  updateBranch(id: string, branch: Branch): Observable<Branch> {
    return this.http.patch<Branch>(`${this.apiUrl}/${id}`, branch, this.getHeaders());
  }

  deleteBranch(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, this.getHeaders());
  }
}
