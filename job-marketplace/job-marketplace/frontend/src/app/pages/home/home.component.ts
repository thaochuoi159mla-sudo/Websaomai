import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  currentUser: any = null;

  categories = [
    {
      id: 'design',
      name: 'Design & Creative',
      description: 'Logo, UI/UX, Branding, Graphic Design',
      icon: '🎨',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=300&fit=crop',
      jobCount: 15,
      avgPrice: '$250-500'
    },
    {
      id: 'development',
      name: 'Web & Mobile Development',
      description: 'Website, Mobile Apps, E-commerce',
      icon: '💻',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      jobCount: 23,
      avgPrice: '$500-2000'
    },
    {
      id: 'writing',
      name: 'Content & Writing',
      description: 'Blog Posts, SEO Content, Copywriting',
      icon: '✍️',
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=300&fit=crop',
      jobCount: 18,
      avgPrice: '$50-300'
    },
    {
      id: 'video',
      name: 'Video & Animation',
      description: 'Video Editing, Motion Graphics, Animation',
      icon: '🎬',
      image: 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=300&fit=crop',
      jobCount: 12,
      avgPrice: '$200-800'
    },
    {
      id: 'marketing',
      name: 'Digital Marketing',
      description: 'Social Media, Ads, SEO, Strategy',
      icon: '📈',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop',
      jobCount: 20,
      avgPrice: '$300-1200'
    },
    {
      id: 'data',
      name: 'Data & Analytics',
      description: 'Data Analysis, Visualization, BI',
      icon: '📊',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop',
      jobCount: 8,
      avgPrice: '$400-900'
    }
  ];

  featuredJobs = [
    {
      id: 1,
      title: 'Thiết kế Logo và Branding',
      category: 'Design',
      amount: 350,
      image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=300&h=200&fit=crop',
      client: 'Startup Tech',
      deadline: '5 days'
    },
    {
      id: 2,
      title: 'Phát triển Website E-commerce',
      category: 'Development',
      amount: 1500,
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=300&h=200&fit=crop',
      client: 'Online Store',
      deadline: '3 weeks'
    },
    {
      id: 6,
      title: 'Mobile App Development',
      category: 'Development',
      amount: 2000,
      image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop',
      client: 'Mobile Startup',
      deadline: '1 month'
    }
  ];

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.currentUser = this.authService.getCurrentUser();
  }

  exploreCategory(categoryId: string) {
    this.router.navigate(['/dashboard'], { queryParams: { category: categoryId } });
  }

  viewJob(jobId: number) {
    this.router.navigate(['/job', jobId]);
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  login() {
    this.router.navigate(['/login']);
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
