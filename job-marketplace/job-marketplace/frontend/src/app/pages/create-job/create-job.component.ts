import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { JobService } from '../../services/job.service';
import { AuthService } from '../../services/auth.service';

interface ImagePreview {
  file: File;
  url: string;
}

@Component({
  selector: 'app-create-job',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './create-job.component.html',
  styleUrls: ['./create-job.component.scss']
})
export class CreateJobComponent {
  job = {
    title: '',
    description: '',
    category: '',
    location: '',
    amount: 0,
    deadline: '',
    requirements: [] as string[],
    skills_required: [] as string[]
  };

  categories = [
    'Design',
    'Development', 
    'Writing',
    'Marketing',
    'Data',
    'Video',
    'Education'
  ];

  newRequirement = '';
  newSkill = '';
  loading = false;
  error = '';
  
  selectedImages: ImagePreview[] = [];
  maxFileSize = 5 * 1024 * 1024; // 5MB
  allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

  constructor(
    private jobService: JobService,
    private authService: AuthService,
    private router: Router
  ) {}

  addRequirement() {
    if (this.newRequirement.trim()) {
      this.job.requirements.push(this.newRequirement.trim());
      this.newRequirement = '';
    }
  }

  removeRequirement(index: number) {
    this.job.requirements.splice(index, 1);
  }

  addSkill() {
    if (this.newSkill.trim()) {
      this.job.skills_required.push(this.newSkill.trim());
      this.newSkill = '';
    }
  }

  removeSkill(index: number) {
    this.job.skills_required.splice(index, 1);
  }

  onSubmit() {
    if (this.validateForm()) {
      this.loading = true;
      this.createJob();
    }
  }

  validateForm(): boolean {
    if (!this.job.title.trim()) {
      this.error = 'Vui lòng nhập tiêu đề công việc';
      return false;
    }
    if (!this.job.description.trim()) {
      this.error = 'Vui lòng nhập mô tả công việc';
      return false;
    }
    if (!this.job.category) {
      this.error = 'Vui lòng chọn danh mục';
      return false;
    }
    if (this.job.amount <= 0) {
      this.error = 'Vui lòng nhập ngân sách hợp lệ';
      return false;
    }
    if (!this.job.deadline) {
      this.error = 'Vui lòng chọn deadline';
      return false;
    }
    this.error = '';
    return true;
  }

  createJob() {
    // Prepare job data with images
    const jobData = {
      ...this.job,
      images: this.selectedImages.map(img => img.url) // Convert to base64 data URLs
    };

    this.jobService.createJob(jobData).subscribe({
      next: (response) => {
        console.log('Job created successfully:', response);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        console.error('Error creating job:', error);
        this.error = 'Có lỗi xảy ra khi tạo công việc: ' + (error.error?.error || 'Lỗi không xác định');
        this.loading = false;
      }
    });
  }

  // Image handling methods
  onImageSelect(event: any) {
    const files: File[] = Array.from(event.target.files);
    this.processFiles(files);
  }

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    
    const files: File[] = Array.from(event.dataTransfer?.files || []);
    this.processFiles(files);
  }

  processFiles(files: File[]) {
    for (const file of files) {
      if (this.validateFile(file)) {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          this.selectedImages.push({
            file: file,
            url: e.target.result
          });
        };
        reader.readAsDataURL(file);
      }
    }
  }

  validateFile(file: File): boolean {
    if (!this.allowedTypes.includes(file.type)) {
      this.error = `File ${file.name} không đúng định dạng. Chỉ chấp nhận JPG, PNG, GIF, WEBP`;
      return false;
    }
    
    if (file.size > this.maxFileSize) {
      this.error = `File ${file.name} quá lớn. Tối đa 5MB`;
      return false;
    }
    
    if (this.selectedImages.length >= 5) {
      this.error = 'Chỉ được upload tối đa 5 hình ảnh';
      return false;
    }
    
    this.error = '';
    return true;
  }

  removeImage(index: number) {
    this.selectedImages.splice(index, 1);
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }
}
