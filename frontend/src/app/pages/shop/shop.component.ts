import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FlowersService } from '../../services/flowers.service';
// import { CartService } from ...

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-6">
      <h1 class="text-3xl font-bold text-gray-800 font-serif">Shop Flowers</h1>
      
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
         <div *ngFor="let flower of flowers()" class="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all border border-gray-100 overflow-hidden group">
            <div class="h-64 bg-gray-100 relative overflow-hidden">
               <img [src]="flower.imageUrl || 'assets/placeholder.jpg'" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
               <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button class="bg-white text-pink-600 font-bold px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all">
                     Add to Cart
                  </button>
               </div>
            </div>
            <div class="p-4">
               <div class="flex justify-between items-start mb-1">
                  <h3 class="font-bold text-gray-800 text-lg">{{ flower.name }}</h3>
                  <span class="text-pink-600 font-bold">\${{ flower.price }}</span>
               </div>
               <p class="text-sm text-gray-500">{{ flower.category?.name }}</p>
            </div>
         </div>
      </div>
    </div>
  `
})
export class ShopComponent {
  flowersService = inject(FlowersService);
  flowers = signal<any[]>([]);

  constructor() {
    this.flowersService.findAll().subscribe(data => this.flowers.set(data));
  }
}
