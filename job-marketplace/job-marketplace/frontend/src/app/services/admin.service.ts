import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private apiUrl = 'http://localhost:9090';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('jwt_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  // Get admin statistics
  getStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/stats`, {
      headers: this.getHeaders()
    });
  }

  // User management
  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/users`, {
      headers: this.getHeaders()
    });
  }

  toggleUserStatus(userId: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/admin/users/${userId}/toggle-status`, {}, {
      headers: this.getHeaders()
    });
  }

  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/users/${userId}`, {
      headers: this.getHeaders()
    });
  }

  // Job management
  getJobs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/admin/jobs`, {
      headers: this.getHeaders()
    });
  }

  createJob(jobData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/admin/jobs`, jobData, {
      headers: this.getHeaders()
    });
  }

  updateJob(jobId: number, jobData: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/admin/jobs/${jobId}`, jobData, {
      headers: this.getHeaders()
    });
  }

  deleteJob(jobId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/admin/jobs/${jobId}`, {
      headers: this.getHeaders()
    });
  }

  getJobById(jobId: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/admin/jobs/${jobId}`, {
      headers: this.getHeaders()
    });
  }
}
