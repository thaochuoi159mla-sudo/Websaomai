import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { JobService } from '../../services/job.service';
import { WalletService } from '../../services/wallet.service';
import { User } from '../../models/user.model';
import { Job } from '../../models/job.model';
import { WalletInfo } from '../../models/wallet.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentUser: User | null = null;
  walletInfo: WalletInfo | null = null;
  availableJobs: Job[] = [];
  myJobs: Job[] = [];
  receivedJobs: Job[] = [];
  loading = {
    user: false,
    wallet: false,
    jobs: false
  };

  constructor(
    private authService: AuthService,
    private jobService: JobService,
    private walletService: WalletService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadWalletInfo();
    this.loadJobs();
  }

  loadCurrentUser(): void {
    this.loading.user = true;
    this.authService.getCurrentUser().subscribe({
      next: (user) => {
        this.currentUser = user;
        this.loading.user = false;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        this.loading.user = false;
      }
    });
  }

  loadWalletInfo(): void {
    this.loading.wallet = true;
    this.walletService.getWalletInfo().subscribe({
      next: (wallet) => {
        this.walletInfo = wallet;
        this.loading.wallet = false;
      },
      error: (error) => {
        console.error('Error loading wallet:', error);
        this.loading.wallet = false;
      }
    });
  }

  loadJobs(): void {
    this.loading.jobs = true;
    
    // Load available jobs
    this.jobService.getAvailableJobs().subscribe({
      next: (jobs) => {
        this.availableJobs = jobs;
      },
      error: (error) => {
        console.error('Error loading available jobs:', error);
      }
    });

    // Load my created jobs
    this.jobService.getMyJobs().subscribe({
      next: (jobs) => {
        this.myJobs = jobs;
      },
      error: (error) => {
        console.error('Error loading my jobs:', error);
      }
    });

    // Load received jobs
    this.jobService.getReceivedJobs().subscribe({
      next: (jobs) => {
        this.receivedJobs = jobs;
        this.loading.jobs = false;
      },
      error: (error) => {
        console.error('Error loading received jobs:', error);
        this.loading.jobs = false;
      }
    });
  }

  acceptJob(jobId: number): void {
    this.jobService.acceptJob(jobId).subscribe({
      next: (response) => {
        console.log('Job accepted:', response);
        this.loadJobs(); // Reload jobs to update UI
      },
      error: (error) => {
        console.error('Error accepting job:', error);
        alert('Error accepting job: ' + (error.error?.error || 'Unknown error'));
      }
    });
  }

  completeJob(jobId: number): void {
    this.jobService.completeJobByDoer(jobId).subscribe({
      next: (response) => {
        console.log('Job completed:', response);
        this.loadJobs(); // Reload jobs to update UI
      },
      error: (error) => {
        console.error('Error completing job:', error);
        alert('Error completing job: ' + (error.error?.error || 'Unknown error'));
      }
    });
  }

  confirmJob(jobId: number): void {
    this.jobService.confirmJobDone(jobId).subscribe({
      next: (response) => {
        console.log('Job confirmed:', response);
        this.loadJobs(); // Reload jobs to update UI
        this.loadWalletInfo(); // Reload wallet to show updated balance
      },
      error: (error) => {
        console.error('Error confirming job:', error);
        alert('Error confirming job: ' + (error.error?.error || 'Unknown error'));
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  viewJobDetail(jobId: number) {
    this.router.navigate(['/job', jobId]);
  }

  getJobImage(category: string): string {
    const imageMap: { [key: string]: string } = {
      'Design': 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=250&fit=crop',
      'Development': 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=250&fit=crop',
      'Writing': 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=250&fit=crop',
      'Video': 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=250&fit=crop',
      'Marketing': 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      'Data': 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'
    };
    
    return imageMap[category] || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop';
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

  scrollToAvailableJobs(): void {
    const element = document.querySelector('.jobs-section h2');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'admin' || this.currentUser?.email === 'admin@jobmarket.com';
  }
}
