import { Routes } from '@angular/router';

export const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/login', 
    pathMatch: 'full' 
  },
//   { 
//     path: 'home', 
//     loadComponent: () => import('../features/home/home.component').then(m => m.HomeComponent) 
//   },
  { 
    path: 'login', 
    loadComponent: () => import('../features/auth/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'register', 
    loadComponent: () => import('../features/auth/register/register.component').then(m => m.RegisterComponent) 
  },

  // Các route khác sẽ thêm dần sau khi tạo component
  { path: '**', redirectTo: '/home' }
];