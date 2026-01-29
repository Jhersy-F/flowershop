import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { MainLayoutComponent } from './components/layout/main-layout/main-layout.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AdminLoginComponent } from './pages/admin/login/login.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
        { path: 'dashboard', component: DashboardComponent },
        { 
          path: 'flowers', 
          loadComponent: () => import('./pages/val-admin/flowers-management/flowers-management.component').then(m => m.FlowersManagementComponent)
        },
        { 
          path: 'shop', 
          loadComponent: () => import('./pages/shop/shop.component').then(m => m.ShopComponent)
        },
        { 
          path: 'branches', 
          loadComponent: () => import('./pages/val-admin/branches-management/branches-management.component').then(m => m.BranchesManagementComponent)
        },
        { 
          path: 'categories', 
          loadComponent: () => import('./pages/val-admin/categories-management/categories-management.component').then(m => m.CategoriesManagementComponent)
        },
        { 
          path: 'inventory', 
          loadComponent: () => import('./pages/val-admin/inventory-management/inventory-management.component').then(m => m.InventoryManagementComponent)
        },
        { 
          path: 'promos', 
          loadComponent: () => import('./pages/val-admin/promos-management/promos-management.component').then(m => m.PromosManagementComponent)
        },
        { 
          path: 'announcements', 
          loadComponent: () => import('./pages/val-admin/announcements-management/announcements-management.component').then(m => m.AnnouncementsManagementComponent)
        },
        // Placeholder for other routes
        { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];
