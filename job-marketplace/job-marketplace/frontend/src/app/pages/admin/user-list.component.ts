import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="user-list-container">
      <h2>Danh sách người dùng hệ thống</h2>
      
      <div class="loading" *ngIf="loading">
        Đang tải...
      </div>
      
      <div class="error" *ngIf="error">
        {{ error }}
      </div>
      
      <div class="users-table" *ngIf="!loading && !error">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Tên</th>
              <th>Email</th>
              <th>Vai trò</th>
              <th>Số dư ví</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let user of users">
              <td>{{ user.ID }}</td>
              <td>{{ user.name }}</td>
              <td>{{ user.email }}</td>
              <td>{{ user.role }}</td>
              <td>\${{ (user.wallet?.balance || 0) | number }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <div class="stats" *ngIf="users.length > 0">
        <p>Tổng số người dùng: {{ users.length }}</p>
      </div>
    </div>
  `,
  styles: [`
    .user-list-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    
    h2 {
      color: #2c3e50;
      margin-bottom: 20px;
      text-align: center;
    }
    
    .loading {
      text-align: center;
      padding: 20px;
      color: #666;
    }
    
    .error {
      background-color: #f8d7da;
      color: #721c24;
      padding: 15px;
      border-radius: 5px;
      margin: 20px 0;
      text-align: center;
    }
    
    .users-table {
      overflow-x: auto;
    }
    
    table {
      width: 100%;
      border-collapse: collapse;
      background: white;
      border-radius: 8px;
      overflow: hidden;
      box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    }
    
    th, td {
      padding: 12px 15px;
      text-align: left;
      border-bottom: 1px solid #ddd;
    }
    
    th {
      background: #3498db;
      color: white;
      font-weight: bold;
    }
    
    tbody tr:hover {
      background-color: #f5f5f5;
    }
    
    tbody tr:nth-child(even) {
      background-color: #f9f9f9;
    }
    
    .stats {
      margin-top: 20px;
      padding: 15px;
      background: #e8f4fd;
      border-radius: 5px;
      text-align: center;
      color: #2980b9;
      font-weight: bold;
    }
    
    @media (max-width: 768px) {
      table, thead, tbody, th, td, tr {
        display: block;
      }
      
      thead tr {
        position: absolute;
        top: -9999px;
        left: -9999px;
      }
      
      tr {
        border: 1px solid #ccc;
        margin-bottom: 10px;
        padding: 10px;
        border-radius: 5px;
        background: white;
      }
      
      td {
        border: none;
        border-bottom: 1px solid #eee;
        position: relative;
        padding-left: 50%;
      }
      
      td:before {
        content: attr(data-label);
        position: absolute;
        left: 6px;
        width: 45%;
        padding-right: 10px;
        white-space: nowrap;
        font-weight: bold;
        color: #333;
      }
    }
  `]
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  loading = false;
  error = '';

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.error = '';
    
    this.authService.getAllUsers().subscribe({
      next: (response) => {
        console.log('Users response:', response);
        // API returns {users: [], count: number, message: string}
        this.users = response.users || [];
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.error = 'Không thể tải danh sách người dùng. Vui lòng thử lại.';
        this.loading = false;
      }
    });
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
