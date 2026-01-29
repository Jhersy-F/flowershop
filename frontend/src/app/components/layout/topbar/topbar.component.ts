import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <header class="h-16 bg-white shadow-sm flex items-center justify-between px-6 z-10 relative">
      <div>
         <!-- Breadcrumbs or Title could go here -->
      </div>
      
      <div class="flex items-center space-x-4">
        <div class="text-right hidden sm:block">
           <div class="text-sm font-semibold text-gray-800">{{ authService.currentUser()?.username }}</div>
           <div class="text-xs text-gray-500 capitalize">{{ authService.currentUser()?.role?.replace('_', ' ') }}</div>
        </div>
        <div class="h-10 w-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold border border-pink-200">
           {{ authService.currentUser()?.username?.charAt(0).toUpperCase() }}
        </div>
      </div>
    </header>
  `
})
export class TopbarComponent {
    authService = inject(AuthService);
}
