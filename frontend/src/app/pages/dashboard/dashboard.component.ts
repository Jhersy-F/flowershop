import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { FlowersService } from '../../services/flowers.service';
import { PromosService } from '../../services/promos.service';
import { AnnouncementsService } from '../../services/announcements.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <h1 class="text-3xl font-bold text-gray-800 font-serif">
          Hello, {{ authService.currentUser()?.username }}!
        </h1>
        <div class="text-sm text-gray-500">
           {{ today | date:'fullDate' }}
        </div>
      </div>

      <!-- Customer View -->
      <div *ngIf="authService.hasRole('customer')" class="space-y-8">
         
         <!-- Promos Carousel / Grid -->
         <section>
            <h2 class="text-xl font-bold text-gray-700 mb-4 flex items-center">
               <span class="mr-2">🎉</span> Special Promos
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
               <div *ngFor="let promo of promos()" class="bg-gradient-to-br from-pink-400 to-rose-500 rounded-xl p-6 text-white shadow-lg transform hover:-translate-y-1 transition-all">
                  <div class="font-bold text-2xl mb-1">{{ promo.discountPercentage }}% OFF</div>
                  <div class="font-medium text-pink-100 mb-4">{{ promo.name }}</div>
                  <p class="text-sm opacity-90">{{ promo.description }}</p>
                  <p class="text-xs mt-4 opacity-75">Valid until {{ promo.endDate | date }}</p>
               </div>
               <!-- Placeholder if empty -->
               <div *ngIf="promos().length === 0" class="col-span-3 text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
                   <p class="text-gray-500">No active promos right now. Check back later!</p>
               </div>
            </div>
         </section>

         <!-- Announcements -->
         <section *ngIf="announcements().length > 0">
            <h2 class="text-xl font-bold text-gray-700 mb-4">📢 Announcements</h2>
            <div class="space-y-4">
               <div *ngFor="let ann of announcements()" class="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg shadow-sm">
                  <h3 class="font-bold text-gray-800">{{ ann.title }}</h3>
                  <p class="text-gray-600 mt-1">{{ ann.content }}</p>
                  <div class="text-xs text-gray-400 mt-2">{{ ann.createdAt | date }}</div>
               </div>
            </div>
         </section>

         <!-- Best Sellers (Flowers) -->
         <section>
            <h2 class="text-xl font-bold text-gray-700 mb-4 flex items-center">
               <span class="mr-2">🌹</span> Best Sellers
            </h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
               <div *ngFor="let flower of flowers().slice(0, 4)" class="bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow overflow-hidden border border-gray-100">
                  <div class="h-48 bg-gray-100 relative">
                     <img [src]="flower.imageUrl || 'assets/placeholder-flower.jpg'" class="w-full h-full object-cover" alt="{{ flower.name }}">
                     <button class="absolute bottom-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-pink-50 text-pink-500 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                     </button>
                  </div>
                  <div class="p-4">
                     <div class="flex justify-between items-start mb-2">
                        <h3 class="font-bold text-gray-800">{{ flower.name }}</h3>
                        <span class="bg-pink-100 text-pink-600 text-xs px-2 py-1 rounded-full font-bold">\${{ flower.price }}</span>
                     </div>
                     <p class="text-sm text-gray-500 line-clamp-2">{{ flower.description }}</p>
                  </div>
               </div>
            </div>
         </section>
      </div>

       <!-- Super Admin & Admin View -->
      <div *ngIf="authService.hasRole('super_admin') || authService.hasRole('admin')" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div class="text-gray-500 text-sm font-medium uppercase tracking-wide">Total Sales</div>
             <div class="text-3xl font-bold text-gray-800 mt-2">$24,500</div>
             <div class="text-green-500 text-sm mt-2 font-medium flex items-center">
                <svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                +12% from last month
             </div>
          </div>
          
           <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div class="text-gray-500 text-sm font-medium uppercase tracking-wide">Active Orders</div>
             <div class="text-3xl font-bold text-gray-800 mt-2">18</div>
             <div class="text-gray-400 text-sm mt-2">Needs attention</div>
          </div>

           <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div class="text-gray-500 text-sm font-medium uppercase tracking-wide">Inventory Status</div>
             <div class="text-3xl font-bold text-gray-800 mt-2">Good</div>
             <div class="text-green-500 text-sm mt-2">All branches stocked</div>
          </div>
      </div>

    </div>
  `
})
export class DashboardComponent implements OnInit {
  authService = inject(AuthService);
  flowersService = inject(FlowersService);
  promosService = inject(PromosService);
  announcementsService = inject(AnnouncementsService); // Mistake: I need to create this service imported above
  // Wait, I created AnnouncementsService in previous write_to_file call
  
  today = new Date();
  promos = signal<any[]>([]);
  announcements = signal<any[]>([]);
  flowers = signal<any[]>([]);

  ngOnInit() {
    if (this.authService.hasRole('customer')) {
        this.loadCustomerData();
    }
  }

  loadCustomerData() {
      this.promosService.findAll().subscribe(data => this.promos.set(data));
      this.announcementsService.findAll().subscribe(data => this.announcements.set(data));
      this.flowersService.findAll().subscribe(data => this.flowers.set(data));
  }
}
