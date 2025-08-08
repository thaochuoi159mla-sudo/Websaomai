import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-admin-jobs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-jobs.component.html',
  styleUrls: ['./admin-jobs.component.scss']
})
export class AdminJobsComponent implements OnInit {
  jobs: Job[] = [];
  loading = false;
  error = '';
  currentUser: any = null;

  constructor(
    private jobService: JobService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
    if (!this.isAdmin()) {
      this.router.navigate(['/dashboard']);
      return;
    }
    this.loadAllJobs();
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'admin' || this.currentUser?.email === 'admin@jobmarket.com';
  }

  // Filter methods for statistics
  getOpenJobsCount(): number {
    return this.jobs.filter(job => job.status === 'open').length;
  }

  getInProgressJobsCount(): number {
    return this.jobs.filter(job => job.status === 'in_progress').length;
  }

  getCompletedJobsCount(): number {
    return this.jobs.filter(job => job.status === 'completed').length;
  }

  getTotalJobsCount(): number {
    return this.jobs.length;
  }

  loadAllJobs() {
    this.loading = true;
    this.jobService.getAllJobs().subscribe({
      next: (jobs) => {
        this.jobs = jobs;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading jobs:', error);
        this.error = 'Không thể tải danh sách công việc';
        this.loading = false;
      }
    });
  }

  deleteJob(jobId: number) {
    if (confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
      this.jobService.deleteJob(jobId).subscribe({
        next: () => {
          this.jobs = this.jobs.filter(job => job.ID !== jobId);
          alert('Đã xóa công việc thành công!');
        },
        error: (error) => {
          console.error('Error deleting job:', error);
          alert('Có lỗi xảy ra khi xóa công việc: ' + (error.error?.error || 'Lỗi không xác định'));
        }
      });
    }
  }

  editJob(jobId: number) {
    this.router.navigate(['/admin/jobs/edit', jobId]);
  }

  viewJob(jobId: number) {
    this.router.navigate(['/job', jobId]);
  }

  createNewJob() {
    this.router.navigate(['/create-job']);
  }

  // Helper method to get creator name
  getCreatorName(job: Job): string {
    return (job as any).creator_name || (job as any).Creator?.name || 'N/A';
  }

  // Helper method to get created date
  getCreatedDate(job: Job): string {
    return (job as any).created_at || (job as any).CreatedAt || new Date().toISOString();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'open': return 'status-open';
      case 'in_progress': return 'status-progress';
      case 'pending_confirmation': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-default';
    }
  }

  getVietnameseStatus(status: string): string {
    switch (status) {
      case 'open': return 'Đang mở';
      case 'in_progress': return 'Đang thực hiện';
      case 'pending_confirmation': return 'Chờ xác nhận';
      case 'completed': return 'Đã hoàn thành';
      case 'cancelled': return 'Đã hủy';
      default: return 'Không xác định';
    }
  }

  getVietnameseCategory(category: string): string {
    switch (category) {
      case 'Design': return 'Thiết kế';
      case 'Development': return 'Lập trình';
      case 'Writing': return 'Viết lách';
      case 'Video': return 'Video';
      case 'Marketing': return 'Marketing';
      case 'Data': return 'Dữ liệu';
      case 'Education': return 'Giáo dục';
      default: return 'Khác';
    }
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }
}
