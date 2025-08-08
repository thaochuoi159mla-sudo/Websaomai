import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WalletInfo, AddBalanceRequest } from '../models/wallet.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private baseUrl = '/api';

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) {}

  getWalletInfo(): Observable<WalletInfo> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.get<WalletInfo>(`${this.baseUrl}/wallet/me`, { headers });
  }

  initiateHold(jobId: number): Observable<any> {
    const headers = this.authService.getAuthHeaders_();
    return this.http.post(`${this.baseUrl}/wallet/initiate-hold`, { job_id: jobId }, { headers });
  }

  // Development utility
  addBalance(data: AddBalanceRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/dev/add-balance`, data);
  }
}
