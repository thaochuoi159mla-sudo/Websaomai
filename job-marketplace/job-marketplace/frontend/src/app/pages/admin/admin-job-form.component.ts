import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-job-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="job-form-container">
      <div class="form-header">
        <h1>{{ isEdit ? '✏️ Chỉnh Sửa Công Việc' : '➕ Tạo Công Việc Mới' }}</h1>
        <button class="btn-back" (click)="goBack()">← Quay Lại</button>
      </div>

      <div class="form-card">
        <form (ngSubmit)="onSubmit()" #jobForm="ngForm">
          <div class="form-row">
            <div class="form-group">
              <label for="title">Tiêu Đề Công Việc *</label>
              <input 
                type="text" 
                id="title" 
                name="title"
                [(ngModel)]="jobData.title" 
                required
                placeholder="Nhập tiêu đề công việc..."
                class="form-control">
            </div>
            
            <div class="form-group">
              <label for="status">Trạng Thái</label>
              <select 
                id="status" 
                name="status"
                [(ngModel)]="jobData.status" 
                class="form-control">
                <option value="pending">Chờ Duyệt</option>
                <option value="active">Hoạt Động</option>
                <option value="completed">Hoàn Thành</option>
                <option value="cancelled">Đã Hủy</option>
              </select>
            </div>
          </div>

          <div class="form-group">
            <label for="description">Mô Tả Công Việc *</label>
            <textarea 
              id="description" 
              name="description"
              [(ngModel)]="jobData.description" 
              required
              rows="4"
              placeholder="Mô tả chi tiết về công việc..."
              class="form-control"></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="salary_min">Lương Tối Thiểu (VND)</label>
              <input 
                type="number" 
                id="salary_min" 
                name="salary_min"
                [(ngModel)]="jobData.salary_min" 
                min="0"
                placeholder="5000000"
                class="form-control">
            </div>
            
            <div class="form-group">
              <label for="salary_max">Lương Tối Đa (VND)</label>
              <input 
                type="number" 
                id="salary_max" 
                name="salary_max"
                [(ngModel)]="jobData.salary_max" 
                min="0"
                placeholder="15000000"
                class="form-control">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="company_name">Tên Công Ty</label>
              <input 
                type="text" 
                id="company_name" 
                name="company_name"
                [(ngModel)]="jobData.company_name" 
                placeholder="Tên công ty..."
                class="form-control">
            </div>
            
            <div class="form-group">
              <label for="location">Địa Điểm</label>
              <input 
                type="text" 
                id="location" 
                name="location"
                [(ngModel)]="jobData.location" 
                placeholder="Hồ Chí Minh, Hà Nội..."
                class="form-control">
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="job_type">Loại Công Việc</label>
              <select 
                id="job_type" 
                name="job_type"
                [(ngModel)]="jobData.job_type" 
                class="form-control">
                <option value="full-time">Toàn Thời Gian</option>
                <option value="part-time">Bán Thời Gian</option>
                <option value="contract">Hợp Đồng</option>
                <option value="internship">Thực Tập</option>
                <option value="freelance">Freelance</option>
              </select>
            </div>
            
            <div class="form-group">
              <label for="created_by">Người Tạo ID</label>
              <input 
                type="number" 
                id="created_by" 
                name="created_by"
                [(ngModel)]="jobData.created_by" 
                placeholder="ID người tạo..."
                class="form-control">
            </div>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-cancel" (click)="goBack()">
              ❌ Hủy
            </button>
            <button 
              type="submit" 
              class="btn-submit" 
              [disabled]="!jobForm.form.valid || isSubmitting">
              {{ isSubmitting ? '⏳ Đang xử lý...' : (isEdit ? '💾 Cập Nhật' : '➕ Tạo Mới') }}
            </button>
          </div>
        </form>
      </div>

      <div *ngIf="message" class="alert" [ngClass]="messageType">
        {{ message }}
      </div>
    </div>
  `,
  styles: [`
    .job-form-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    .form-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      padding: 20px 0;
      border-bottom: 2px solid #e1e5e9;
    }

    .form-header h1 {
      color: #333;
      margin: 0;
      font-size: 2rem;
    }

    .btn-back {
      background: #6c757d;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-back:hover {
      background: #5a6268;
      transform: translateY(-2px);
    }

    .form-card {
      background: white;
      border-radius: 15px;
      padding: 30px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.08);
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 20px;
    }

    .form-group {
      margin-bottom: 20px;
    }

    .form-group label {
      display: block;
      margin-bottom: 8px;
      color: #333;
      font-weight: 600;
    }

    .form-control {
      width: 100%;
      padding: 12px 15px;
      border: 2px solid #e1e5e9;
      border-radius: 8px;
      font-size: 14px;
      transition: border-color 0.3s ease;
      background: #f8f9fa;
    }

    .form-control:focus {
      outline: none;
      border-color: #667eea;
      background: white;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
    }

    textarea.form-control {
      resize: vertical;
      min-height: 100px;
    }

    .form-actions {
      display: flex;
      gap: 15px;
      justify-content: flex-end;
      margin-top: 30px;
      padding-top: 20px;
      border-top: 1px solid #e1e5e9;
    }

    .btn-cancel, .btn-submit {
      padding: 12px 24px;
      border: none;
      border-radius: 8px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s ease;
      font-size: 14px;
    }

    .btn-cancel {
      background: #dc3545;
      color: white;
    }

    .btn-cancel:hover {
      background: #c82333;
      transform: translateY(-2px);
    }

    .btn-submit {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }

    .btn-submit:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
    }

    .btn-submit:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .alert {
      margin-top: 20px;
      padding: 15px;
      border-radius: 8px;
      font-weight: 600;
    }

    .alert.success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    .alert.error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }

    @media (max-width: 768px) {
      .form-header {
        flex-direction: column;
        gap: 15px;
        text-align: center;
      }

      .form-row {
        grid-template-columns: 1fr;
      }

      .form-actions {
        flex-direction: column;
      }

      .job-form-container {
        padding: 10px;
      }

      .form-card {
        padding: 20px;
      }
    }
  `]
})
export class AdminJobFormComponent implements OnInit {
  isEdit = false;
  jobId: number | null = null;
  isSubmitting = false;
  message = '';
  messageType = '';

  jobData = {
    title: '',
    description: '',
    company_name: '',
    location: '',
    salary_min: 0,
    salary_max: 0,
    job_type: 'full-time',
    status: 'active',
    created_by: 1
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private adminService: AdminService
  ) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.jobId = +params['id'];
        this.isEdit = true;
        this.loadJob();
      }
    });
  }

  async loadJob() {
    if (!this.jobId) return;

    try {
      const job = await this.adminService.getJobById(this.jobId).toPromise();
      this.jobData = {
        title: job.title || '',
        description: job.description || '',
        company_name: job.company_name || '',
        location: job.location || '',
        salary_min: job.salary_min || 0,
        salary_max: job.salary_max || 0,
        job_type: job.job_type || 'full-time',
        status: job.status || 'active',
        created_by: job.created_by || 1
      };
    } catch (error) {
      this.showMessage('Lỗi khi tải thông tin công việc!', 'error');
      console.error('Error loading job:', error);
    }
  }

  async onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;

    try {
      if (this.isEdit && this.jobId) {
        await this.adminService.updateJob(this.jobId, this.jobData).toPromise();
        this.showMessage('Cập nhật công việc thành công!', 'success');
      } else {
        await this.adminService.createJob(this.jobData).toPromise();
        this.showMessage('Tạo công việc mới thành công!', 'success');
      }

      setTimeout(() => {
        this.goBack();
      }, 2000);

    } catch (error) {
      this.showMessage('Có lỗi xảy ra! Vui lòng thử lại.', 'error');
      console.error('Error saving job:', error);
    } finally {
      this.isSubmitting = false;
    }
  }

  showMessage(message: string, type: string) {
    this.message = message;
    this.messageType = type;

    setTimeout(() => {
      this.message = '';
      this.messageType = '';
    }, 5000);
  }

  goBack() {
    this.router.navigate(['/admin']);
  }
}
