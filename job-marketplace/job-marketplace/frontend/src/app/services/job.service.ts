import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Job, CreateJobRequest, JobResponse } from '../models/job.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class JobService {
  private baseUrl = '/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  createJob(data: CreateJobRequest): Observable<Job> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.post<Job>(`${this.baseUrl}/jobs`, data, { headers });
  }

  getAvailableJobs(): Observable<Job[]> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job[]>(`${this.baseUrl}/jobs/available`, { headers });
  }

  getMyJobs(): Observable<Job[]> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job[]>(`${this.baseUrl}/jobs/mine`, { headers });
  }

  getCreatedJobs(): Observable<Job[]> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job[]>(`${this.baseUrl}/jobs/created`, { headers });
  }

  getReceivedJobs(): Observable<Job[]> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job[]>(`${this.baseUrl}/jobs/received`, { headers });
  }

  acceptJob(jobId: number): Observable<JobResponse> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.post<JobResponse>(`${this.baseUrl}/jobs/${jobId}/accept`, {}, { headers });
  }

  completeJobByDoer(jobId: number): Observable<Job> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.post<Job>(`${this.baseUrl}/jobs/${jobId}/complete-by-doer`, {}, { headers });
  }

  confirmJobDone(jobId: number): Observable<JobResponse> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.post<JobResponse>(`${this.baseUrl}/jobs/${jobId}/confirm-done`, {}, { headers });
  }

  updateJobStatus(jobId: number, status: string): Observable<Job> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.patch<Job>(`${this.baseUrl}/jobs/${jobId}/status`, { status }, { headers });
  }

  // Admin methods
  getAllJobs(): Observable<Job[]> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job[]>(`${this.baseUrl}/jobs/all`, { headers });
  }

  getJobById(jobId: number): Observable<Job> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<Job>(`${this.baseUrl}/jobs/${jobId}`, { headers });
  }

  updateJob(jobId: number, data: Partial<CreateJobRequest>): Observable<Job> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.put<Job>(`${this.baseUrl}/jobs/${jobId}`, data, { headers });
  }

  deleteJob(jobId: number): Observable<any> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.delete(`${this.baseUrl}/jobs/${jobId}`, { headers });
  }
}
