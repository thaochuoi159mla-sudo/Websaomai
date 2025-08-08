import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { AdminService } from '../../services/admin.service';
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="admin-dashboard">
      <div class="admin-header">
        <h1>📊 Bảng Điều Khiển Admin</h1>
        <div class="admin-nav">
          <button 
            class="nav-btn" 
            [class.active]="activeTab === 'stats'"
            (click)="setActiveTab('stats')">
            📈 Thống Kê
          </button>
          <button 
            class="nav-btn" 
            [class.active]="activeTab === 'users'"
            (click)="setActiveTab('users')">
            👥 Quản Lý Người Dùng
          </button>
          <button 
            class="nav-btn" 
            [class.active]="activeTab === 'jobs'"
            (click)="setActiveTab('jobs')">
            💼 Quản Lý Công Việc
          </button>
        </div>
      </div>

      <!-- Statistics Tab -->
      <div *ngIf="activeTab === 'stats'" class="admin-content">
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-icon">👥</div>
            <div class="stat-info">
              <h3>Tổng Người Dùng</h3>
              <p class="stat-number">{{ stats.totalUsers }}</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💼</div>
            <div class="stat-info">
              <h3>Tổng Công Việc</h3>
              <p class="stat-number">{{ stats.totalJobs }}</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">✅</div>
            <div class="stat-info">
              <h3>Công Việc Hoàn Thành</h3>
              <p class="stat-number">{{ stats.completedJobs }}</p>
            </div>
          </div>
          <div class="stat-card">
            <div class="stat-icon">💰</div>
            <div class="stat-info">
              <h3>Tổng Doanh Thu</h3>
              <p class="stat-number">{{ stats.totalRevenue | currency:'VND':'symbol':'1.0-0' }}</p>
            </div>
          </div>
        </div>

        <div class="charts-section">
          <div class="chart-card">
            <h3>📈 Thống Kê Theo Tháng</h3>
            <div class="chart-placeholder">
              <p>Biểu đồ sẽ được hiển thị ở đây</p>
            </div>
          </div>
          <div class="chart-card">
            <h3>📊 Phân Loại Công Việc</h3>
            <div class="chart-placeholder">
              <p>Biểu đồ phân loại sẽ được hiển thị ở đây</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Users Management Tab -->
      <div *ngIf="activeTab === 'users'" class="admin-content">
        <div class="section-header">
          <h2>👥 Quản Lý Người Dùng</h2>
          <div class="search-bar">
            <input 
              type="text" 
              placeholder="🔍 Tìm kiếm người dùng..." 
              [(ngModel)]="userSearchTerm"
              (input)="searchUsers()">
          </div>
        </div>

        <div class="users-table" *ngIf="users.length > 0">
          <div class="table-header">
            <div class="col">ID</div>
            <div class="col">Tên</div>
            <div class="col">Email</div>
            <div class="col">Vai Trò</div>
            <div class="col">Ngày Tạo</div>
            <div class="col">Trạng Thái</div>
            <div class="col">Hành Động</div>
          </div>
          <div class="table-row" *ngFor="let user of filteredUsers">
            <div class="col">{{ user.id }}</div>
            <div class="col">{{ user.full_name || user.name || 'N/A' }}</div>
            <div class="col">{{ user.email }}</div>
            <div class="col">
              <span class="role-badge" [class]="user.user_type || user.role">{{ user.user_type || user.role || 'user' }}</span>
            </div>
            <div class="col">{{ user.created_at | date:'dd/MM/yyyy' }}</div>
            <div class="col">
              <span class="status-badge" [class.active]="user.is_active">
                {{ user.is_active ? 'Hoạt Động' : 'Bị Khóa' }}
              </span>
            </div>
            <div class="col actions">
              <button 
                class="btn-action edit" 
                (click)="editUser(user)"
                title="Chỉnh sửa">
                ✏️
              </button>
              <button 
                class="btn-action toggle" 
                (click)="toggleUserStatus(user)"
                [title]="user.is_active ? 'Khóa tài khoản' : 'Kích hoạt tài khoản'">
                {{ user.is_active ? '🔒' : '🔓' }}
              </button>
              <button 
                class="btn-action delete" 
                (click)="deleteUser(user)"
                title="Xóa">
                🗑️
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="users.length === 0" class="empty-state">
          <p>Không có người dùng nào</p>
        </div>
      </div>

      <!-- Jobs Management Tab -->
      <div *ngIf="activeTab === 'jobs'" class="admin-content">
        <div class="section-header">
          <h2>💼 Quản Lý Công Việc</h2>
          <div class="actions-bar">
            <input 
              type="text" 
              placeholder="🔍 Tìm kiếm công việc..." 
              [(ngModel)]="jobSearchTerm"
              (input)="searchJobs()">
            <button class="btn-primary" (click)="createJob()">
              ➕ Tạo Công Việc Mới
            </button>
          </div>
        </div>

        <div class="jobs-grid" *ngIf="jobs.length > 0">
          <div class="job-card" *ngFor="let job of filteredJobs">
            <div class="job-header">
              <h3>{{ job.title }}</h3>
              <span class="status-badge" [class]="job.status">{{ getStatusText(job.status) }}</span>
            </div>
            <div class="job-info">
              <p><strong>Mô tả:</strong> {{ (job.description || job.desc || '') | slice:0:100 }}...</p>
              <p><strong>Giá:</strong> {{ (job.price || job.salary_min || 0) | currency:'VND':'symbol':'1.0-0' }}</p>
              <p><strong>Người tạo:</strong> {{ job.creator_name || job.created_by || 'N/A' }}</p>
              <p><strong>Ngày tạo:</strong> {{ job.created_at | date:'dd/MM/yyyy HH:mm' }}</p>
            </div>
            <div class="job-actions">
              <button class="btn-action edit" (click)="editJob(job)" title="Chỉnh sửa">
                ✏️ Sửa
              </button>
              <button class="btn-action view" (click)="viewJob(job)" title="Xem chi tiết">
                👁️ Xem
              </button>
              <button class="btn-action delete" (click)="deleteJob(job)" title="Xóa">
                🗑️ Xóa
              </button>
            </div>
          </div>
        </div>

        <div *ngIf="jobs.length === 0" class="empty-state">
          <p>Không có công việc nào</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .admin-header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 30px;
      border-radius: 15px;
      margin-bottom: 30px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }

    .admin-header h1 {
      margin: 0 0 20px 0;
      font-size: 2.5rem;
      font-weight: 700;
    }

    .admin-nav {
      display: flex;
      gap: 15px;
    }

    .nav-btn {
      background: rgba(255,255,255,0.2);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
      backdrop-filter: blur(10px);
    }

    .nav-btn:hover {
      background: rgba(255,255,255,0.3);
      transform: translateY(-2px);
    }

    .nav-btn.active {
      background: white;
      color: #667eea;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    .admin-content {
      animation: fadeIn 0.5s ease-in;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    /* Statistics Styles */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }

    .stat-card {
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.08);
      display: flex;
      align-items: center;
      gap: 20px;
      transition: transform 0.3s ease;
    }

    .stat-card:hover {
      transform: translateY(-5px);
    }

    .stat-icon {
      font-size: 3rem;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-info h3 {
      margin: 0 0 10px 0;
      color: #333;
      font-size: 1.1rem;
    }

    .stat-number {
      font-size: 2.5rem;
      font-weight: 700;
      color: #667eea;
      margin: 0;
    }

    .charts-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
    }

    .chart-card {
      background: white;
      padding: 25px;
      border-radius: 15px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.08);
    }

    .chart-placeholder {
      height: 200px;
      background: #f8f9fa;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #666;
    }

    /* Users Management Styles */
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 25px;
    }

    .section-header h2 {
      color: #333;
      margin: 0;
    }

    .search-bar input, .actions-bar input {
      padding: 12px 20px;
      border: 2px solid #e1e5e9;
      border-radius: 25px;
      font-size: 14px;
      width: 300px;
      transition: border-color 0.3s ease;
    }

    .search-bar input:focus, .actions-bar input:focus {
      outline: none;
      border-color: #667eea;
    }

    .actions-bar {
      display: flex;
      gap: 15px;
      align-items: center;
    }

    .btn-primary {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 25px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    .users-table {
      background: white;
      border-radius: 15px;
      overflow: hidden;
      box-shadow: 0 5px 15px rgba(0,0,0,0.08);
    }

    .table-header, .table-row {
      display: grid;
      grid-template-columns: 80px 1fr 1fr 100px 120px 120px 120px;
      gap: 15px;
      padding: 15px 20px;
      align-items: center;
    }

    .table-header {
      background: #f8f9fa;
      font-weight: 600;
      color: #333;
      border-bottom: 2px solid #e1e5e9;
    }

    .table-row {
      border-bottom: 1px solid #e1e5e9;
      transition: background-color 0.3s ease;
    }

    .table-row:hover {
      background: #f8f9fa;
    }

    .role-badge, .status-badge {
      padding: 5px 12px;
      border-radius: 15px;
      font-size: 12px;
      font-weight: 600;
      text-align: center;
    }

    .role-badge.admin {
      background: #ff6b6b;
      color: white;
    }

    .role-badge.user {
      background: #4ecdc4;
      color: white;
    }

    .role-badge.manager {
      background: #6c5ce7;
      color: white;
    }

    .status-badge {
      background: #feca57;
      color: white;
    }

    .status-badge.active {
      background: #2ed573;
    }

    .actions {
      display: flex;
      gap: 8px;
    }

    .btn-action {
      background: none;
      border: none;
      padding: 8px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
    }

    .btn-action.edit {
      background: #74b9ff;
      color: white;
    }

    .btn-action.delete {
      background: #ff7675;
      color: white;
    }

    .btn-action.toggle {
      background: #fdcb6e;
      color: white;
    }

    .btn-action.view {
      background: #6c5ce7;
      color: white;
    }

    .btn-action:hover {
      transform: scale(1.1);
    }

    /* Jobs Management Styles */
    .jobs-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
    }

    .job-card {
      background: white;
      border-radius: 15px;
      padding: 20px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.08);
      transition: transform 0.3s ease;
    }

    .job-card:hover {
      transform: translateY(-5px);
    }

    .job-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 15px;
    }

    .job-header h3 {
      margin: 0;
      color: #333;
      font-size: 1.2rem;
    }

    .status-badge.pending {
      background: #fdcb6e;
      color: white;
    }

    .status-badge.in_progress {
      background: #74b9ff;
      color: white;
    }

    .status-badge.completed {
      background: #2ed573;
      color: white;
    }

    .status-badge.cancelled {
      background: #ff7675;
      color: white;
    }

    .job-info {
      margin-bottom: 15px;
    }

    .job-info p {
      margin: 8px 0;
      color: #666;
      font-size: 14px;
    }

    .job-actions {
      display: flex;
      gap: 10px;
    }

    .empty-state {
      text-align: center;
      padding: 60px 20px;
      color: #666;
      font-size: 1.1rem;
    }

    @media (max-width: 768px) {
      .admin-nav {
        flex-direction: column;
      }

      .section-header {
        flex-direction: column;
        gap: 15px;
      }

      .actions-bar {
        flex-direction: column;
        width: 100%;
      }

      .actions-bar input {
        width: 100%;
      }

      .table-header, .table-row {
        grid-template-columns: 1fr;
        gap: 5px;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .charts-section {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'stats';
  
  stats = {
    totalUsers: 0,
    totalJobs: 0,
    completedJobs: 0,
    totalRevenue: 0
  };

  users: any[] = [];
  filteredUsers: any[] = [];
  userSearchTerm = '';

  jobs: any[] = [];
  filteredJobs: any[] = [];
  jobSearchTerm = '';

  constructor(
    private authService: AuthService,
    private adminService: AdminService,
    private router: Router
  ) {}

  ngOnInit() {
    // Check for stored active tab
    const storedTab = localStorage.getItem('adminActiveTab');
    if (storedTab && ['stats', 'users', 'jobs'].includes(storedTab)) {
      this.activeTab = storedTab;
    }

    this.loadStats();
    this.loadUsers();
    this.loadJobs();
  }

  setActiveTab(tab: string) {
    this.activeTab = tab;
    // Store the selection
    localStorage.setItem('adminActiveTab', tab);
  }

  async loadStats() {
    try {
      this.stats = await firstValueFrom(this.adminService.getStats());
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  }

  async loadUsers() {
    try {
      this.users = await firstValueFrom(this.adminService.getUsers());
      this.filteredUsers = [...this.users];
    } catch (error) {
      console.error('Error loading users:', error);
    }
  }

  async loadJobs() {
    try {
      this.jobs = await firstValueFrom(this.adminService.getJobs());
      this.filteredJobs = [...this.jobs];
    } catch (error) {
      console.error('Error loading jobs:', error);
    }
  }

  searchUsers() {
    if (!this.userSearchTerm) {
      this.filteredUsers = [...this.users];
    } else {
      this.filteredUsers = this.users.filter(user => 
        (user.full_name || user.name || '').toLowerCase().includes(this.userSearchTerm.toLowerCase()) ||
        (user.email || '').toLowerCase().includes(this.userSearchTerm.toLowerCase())
      );
    }
  }

  searchJobs() {
    if (!this.jobSearchTerm) {
      this.filteredJobs = [...this.jobs];
    } else {
      this.filteredJobs = this.jobs.filter(job => 
        (job.title || '').toLowerCase().includes(this.jobSearchTerm.toLowerCase()) ||
        (job.description || job.desc || '').toLowerCase().includes(this.jobSearchTerm.toLowerCase())
      );
    }
  }

  editUser(user: any) {
    // Implement edit user functionality
    console.log('Edit user:', user);
  }

  async toggleUserStatus(user: any) {
    try {
      await firstValueFrom(this.adminService.toggleUserStatus(user.id));
      user.is_active = !user.is_active;
    } catch (error) {
      console.error('Error toggling user status:', error);
    }
  }

  async deleteUser(user: any) {
    if (confirm('Bạn có chắc chắn muốn xóa người dùng này?')) {
      try {
        await firstValueFrom(this.adminService.deleteUser(user.id));
        this.loadUsers();
      } catch (error) {
        console.error('Error deleting user:', error);
      }
    }
  }

  createJob() {
    this.router.navigate(['/admin/create-job']);
  }

  editJob(job: any) {
    this.router.navigate(['/admin/edit-job', job.id]);
  }

  viewJob(job: any) {
    this.router.navigate(['/job', job.id]);
  }

  async deleteJob(job: any) {
    if (confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
      try {
        await firstValueFrom(this.adminService.deleteJob(job.id));
        this.loadJobs();
      } catch (error) {
        console.error('Error deleting job:', error);
      }
    }
  }

  getStatusText(status: string): string {
    const statusMap: { [key: string]: string } = {
      'pending': 'Chờ Duyệt',
      'in_progress': 'Đang Thực Hiện',
      'completed': 'Hoàn Thành',
      'cancelled': 'Đã Hủy'
    };
    return statusMap[status] || status;
  }
}
