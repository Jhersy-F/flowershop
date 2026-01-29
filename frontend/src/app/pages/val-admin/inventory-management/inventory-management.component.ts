import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { InventoryService } from '../../../services/inventory.service';
import { FlowersService } from '../../../services/flowers.service';
import { BranchService } from '../../../services/branch.service';

@Component({
  selector: 'app-inventory-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-6 p-6">
      <div class="flex justify-between items-center">
        <div>
           <h1 class="text-3xl font-serif text-gray-800">Inventory Management</h1>
           <p class="text-gray-500 mt-1">Track and manage stock levels across all branches</p>
        </div>
        <button (click)="openModal()" class="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-all shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5">
          <span class="text-xl">+</span> Add Inventory Item
        </button>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50 border-b border-gray-100">
            <tr>
              <th class="p-4 font-semibold text-gray-600">Flower</th>
              <th class="p-4 font-semibold text-gray-600">Branch</th>
              <th class="p-4 font-semibold text-gray-600">Stock Level</th>
              <th class="p-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let item of inventory()" class="hover:bg-gray-50 transition-colors">
              <td class="p-4">
                <div class="flex items-center gap-3">
                    <img [src]="item.flower?.imageUrl || 'https://placehold.co/50x50'" class="w-10 h-10 rounded-full object-cover border border-gray-200">
                    <span class="font-medium text-gray-800">{{ item.flower?.name || 'Unknown Flower' }}</span>
                </div>
              </td>
              <td class="p-4">
                 <span [class]="item.branch ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'" class="px-3 py-1 rounded-full text-sm font-medium">
                    {{ item.branch?.name || 'Main Warehouse' }}
                 </span>
              </td>
              <td class="p-4">
                 <span [class]="item.quantity > 10 ? 'text-green-600' : 'text-red-500'" class="font-bold">
                    {{ item.quantity }}
                 </span>
              </td>
              <td class="p-4">
                 <div class="flex justify-end space-x-2">
                    <button (click)="edit(item)" class="p-2 text-gray-400 hover:text-indigo-600 transition-colors bg-white border border-gray-200 rounded-lg hover:border-indigo-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                    </button>
                    <button (click)="delete(item.id)" class="p-2 text-gray-400 hover:text-red-600 transition-colors bg-white border border-gray-200 rounded-lg hover:border-red-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 000-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                        </svg>
                    </button>
                 </div>
              </td>
            </tr>
            <tr *ngIf="inventory().length === 0">
               <td colspan="4" class="p-12 text-center text-gray-500">
                  No inventory records found.
               </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Modal -->
      <div *ngIf="showModal()" class="fixed inset-0 z-[60]" aria-labelledby="modal-title" role="dialog" aria-modal="true">
         <div class="fixed inset-0 bg-gray-500/75 transition-opacity" (click)="closeModal()"></div>
         
         <div class="fixed inset-0 z-10 w-screen overflow-y-auto">
            <div class="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
               <div class="relative transform overflow-hidden rounded-2xl bg-white text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg">
                  <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                     <h2 class="text-2xl font-bold mb-6 font-serif text-gray-900">{{ isEditing() ? 'Update Stock' : 'Add Inventory Item' }}</h2>
                     <form [formGroup]="form" (ngSubmit)="save()">
                        <div class="space-y-4">
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Flower</label>
                              <select formControlName="flower" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow bg-white text-gray-900">
                                 <option value="">Select Flower</option>
                                 <option *ngFor="let f of flowers()" [value]="f.id">{{ f.name }}</option>
                              </select>
                           </div>
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Branch</label>
                              <select formControlName="branch" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow bg-white text-gray-900">
                                 <option value="">Main Warehouse (Global)</option>
                                 <option *ngFor="let b of branches()" [value]="b.id">{{ b.name }}</option>
                              </select>
                           </div>
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                              <input type="number" formControlName="quantity" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-indigo-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="0">
                           </div>
                        </div>
                        <div class="bg-gray-50 -mx-6 -mb-4 mt-6 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl">
                           <button type="submit" [disabled]="form.invalid || isLoading()" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                              {{ isEditing() ? 'Update Stock' : 'Add Item' }}
                           </button>
                           <button type="button" (click)="closeModal()" class="mt-3 w-full inline-flex justify-center rounded-lg border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm">
                              Cancel
                           </button>
                        </div>
                     </form>
                  </div>
               </div>
            </div>
         </div>
      </div>
    </div>
  `
})
export class InventoryManagementComponent implements OnInit {
  inventoryService = inject(InventoryService);
  flowersService = inject(FlowersService);
  branchService = inject(BranchService);
  fb = inject(FormBuilder);
  
  inventory = signal<any[]>([]);
  flowers = signal<any[]>([]);
  branches = signal<any[]>([]);
  
  showModal = signal(false);
  isEditing = signal(false);
  isLoading = signal(false);
  currentId = signal<string | null>(null);

  form = this.fb.group({
    flower: ['', Validators.required],
    branch: [''],
    quantity: [0, [Validators.required, Validators.min(0)]],
  });

  ngOnInit() {
    this.loadData();
    this.loadOptions();
  }

  loadData() {
    this.inventoryService.findAll().subscribe({
      next: (data) => this.inventory.set(data),
      error: (err) => console.error(err)
    });
  }

  loadOptions() {
    this.flowersService.findAll().subscribe({
        next: (data) => this.flowers.set(data),
        error: (err) => console.error(err)
    });
    this.branchService.getBranches().subscribe({
        next: (data) => this.branches.set(data),
        error: (err) => console.error(err)
    });
  }

  openModal() {
    this.isEditing.set(false);
    this.currentId.set(null);
    this.form.reset({ quantity: 0, branch: '' });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  edit(item: any) {
    this.isEditing.set(true);
    this.currentId.set(item.id);
    this.form.patchValue({
        flower: item.flower?.id,
        branch: item.branch?.id || '',
        quantity: item.quantity
    });
    this.showModal.set(true);
  }

  save() {
    if (this.form.valid) {
        this.isLoading.set(true);
        const data = this.form.value;
        if (data.branch === '') data.branch = null; // Handle empty string as null

        if (this.isEditing()) {
            this.inventoryService.update(this.currentId()!, data).subscribe({
                next: () => {
                    this.loadData();
                    this.closeModal();
                    this.isLoading.set(false);
                },
                error: (err) => {
                    console.error(err);
                    this.isLoading.set(false);
                }
            });
        } else {
            this.inventoryService.create(data).subscribe({
                next: () => {
                    this.loadData();
                    this.closeModal();
                    this.isLoading.set(false);
                },
                error: (err) => {
                    console.error(err);
                    this.isLoading.set(false);
                }
            });
        }
    }
  }

  delete(id: string) {
      if(confirm('Are you sure you want to remove this inventory record?')) {
          this.inventoryService.delete(id).subscribe(() => this.loadData());
      }
  }
}
