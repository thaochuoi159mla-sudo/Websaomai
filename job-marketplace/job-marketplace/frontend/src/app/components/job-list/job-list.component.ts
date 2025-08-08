import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Job } from '../../models/job.model';

@Component({
  selector: 'app-job-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './job-list.component.html',
  styleUrls: ['./job-list.component.scss']
})
export class JobListComponent {
  @Input() jobs: Job[] = [];
  @Input() showAcceptButton = false;
  @Input() showCompleteButton = false;
  @Input() showConfirmButton = false;
  @Input() loading = false;

  @Output() acceptJob = new EventEmitter<Job>();
  @Output() completeJob = new EventEmitter<Job>();
  @Output() confirmJob = new EventEmitter<Job>();

  onAcceptJob(job: Job): void {
    this.acceptJob.emit(job);
  }

  onCompleteJob(job: Job): void {
    this.completeJob.emit(job);
  }

  onConfirmJob(job: Job): void {
    this.confirmJob.emit(job);
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'open': return '#28a745';
      case 'in_progress': return '#ffc107';
      case 'pending_confirmation': return '#17a2b8';
      case 'completed': return '#6f42c1';
      case 'cancelled': return '#dc3545';
      default: return '#6c757d';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'open': return 'Open';
      case 'in_progress': return 'In Progress';
      case 'pending_confirmation': return 'Pending Confirmation';
      case 'completed': return 'Completed';
      case 'cancelled': return 'Cancelled';
      default: return status;
    }
  }
}
