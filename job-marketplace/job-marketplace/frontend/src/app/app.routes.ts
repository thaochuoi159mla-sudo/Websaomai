import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { adminGuard } from './guards/admin.guard';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/home', 
    pathMatch: 'full' 
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'forgot-password',
    loadComponent: () => import('./auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [authGuard]
  },
  {
    path: 'job/:id',
    loadComponent: () => import('./pages/job-detail/job-detail.component').then(m => m.JobDetailComponent)
  },
  {
    path: 'create-job',
    loadComponent: () => import('./pages/create-job/create-job.component').then(m => m.CreateJobComponent),
    canActivate: [authGuard]
  },
  // {
  //   path: 'admin',
  //   loadComponent: () => import('./pages/admin/admin-dashboard.component').then(m => m.AdminDashboardComponent),
  //   canActivate: [authGuard, adminGuard]
  // },
  // {
  //   path: 'admin/create-job',
  //   loadComponent: () => import('./pages/admin/admin-job-form.component').then(m => m.AdminJobFormComponent),
  //   canActivate: [authGuard, adminGuard]
  // },
  // {
  //   path: 'admin/edit-job/:id',
  //   loadComponent: () => import('./pages/admin/admin-job-form.component').then(m => m.AdminJobFormComponent),
  //   canActivate: [authGuard, adminGuard]
  // },
  // {
  //   path: 'admin/jobs',
  //   loadComponent: () => import('./pages/admin/admin-jobs.component').then(m => m.AdminJobsComponent),
  //   canActivate: [authGuard, adminGuard]
  // },
  // {
  //   path: 'admin/users',
  //   loadComponent: () => import('./pages/admin/user-list.component').then(m => m.UserListComponent),
  //   canActivate: [authGuard, adminGuard]
  // },
  {
    path: '**',
    redirectTo: '/login'
  }
];
