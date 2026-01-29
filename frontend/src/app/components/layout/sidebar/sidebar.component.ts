import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="w-64 bg-white h-full shadow-md flex flex-col transition-all duration-300">
      <div class="p-6 border-b border-pink-100">
         <h2 class="text-2xl font-bold text-pink-600 font-serif">FlowerShop</h2>
      </div>
      
      <nav class="flex-1 overflow-y-auto py-4">
        <ul class="space-y-1 px-3">
          <!-- Common -->
          <li>
            <a routerLink="/dashboard" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600 transition-colors">
              <span class="font-medium">Dashboard</span>
            </a>
          </li>

          <!-- Super Admin -->
          <ng-container *ngIf="isSuperAdmin()">
            <li>
              <a routerLink="/users" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                <span class="font-medium">Users</span>
              </a>
            </li>
            <li>
                <a routerLink="/branches" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Branches</span>
                </a>
             </li>
             <li>
                <a routerLink="/categories" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Categories</span>
                </a>
             </li>
             <li>
                <a routerLink="/flowers" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Flowers</span>
                </a>
             </li>
             <li>
                <a routerLink="/inventory" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Inventory (Global)</span>
                </a>
             </li>
             <li>
                <a routerLink="/promos" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Promos</span>
                </a>
             </li>
              <li>
                <a routerLink="/announcements" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Announcements</span>
                </a>
             </li>
          </ng-container>

          <!-- Branch Admin -->
          <ng-container *ngIf="isAdmin()">
             <li>
                <a routerLink="/inventory" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">My Inventory</span>
                </a>
             </li>
             <li>
                <a routerLink="/orders" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Orders</span>
                </a>
             </li>
          </ng-container>

           <!-- Customer -->
          <ng-container *ngIf="isCustomer()">
             <li>
                <a routerLink="/shop" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">Shop</span>
                </a>
             </li>
             <li>
                <a routerLink="/my-orders" routerLinkActive="bg-pink-50 text-pink-600" class="flex items-center p-3 rounded-lg text-gray-600 hover:bg-pink-50 hover:text-pink-600">
                  <span class="font-medium">My Orders</span>
                </a>
             </li>
          </ng-container>

        </ul>
      </nav>
      
      <div class="p-4 border-t border-pink-100">
         <button (click)="authService.logout()" class="w-full flex items-center justify-center p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors">
            Logout
         </button>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  authService = inject(AuthService);
  
  isSuperAdmin = computed(() => this.authService.hasRole('super_admin'));
  isAdmin = computed(() => this.authService.hasRole('admin'));
  isCustomer = computed(() => this.authService.hasRole('customer'));
}
