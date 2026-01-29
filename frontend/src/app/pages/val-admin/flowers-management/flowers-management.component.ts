import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FlowersService } from '../../../services/flowers.service';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-flowers-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-6 p-6">
      <div class="flex justify-between items-center">
        <div>
           <h1 class="text-3xl font-serif text-gray-800">Flowers Management</h1>
           <p class="text-gray-500 mt-1">Manage your flower inventory</p>
        </div>
        <button (click)="openModal()" class="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-all shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5">
          <span class="text-xl">+</span> Add Flower
        </button>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50 border-b border-gray-100">
            <tr>
              <th class="p-4 font-semibold text-gray-600">Image</th>
              <th class="p-4 font-semibold text-gray-600">Name</th>
              <th class="p-4 font-semibold text-gray-600">Price</th>
              <th class="p-4 font-semibold text-gray-600">Category</th>
              <th class="p-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let flower of flowers()" class="hover:bg-gray-50 transition-colors">
              <td class="p-4">
                <img [src]="flower.imageUrl || 'https://placehold.co/100x100?text=No+Image'" class="w-16 h-16 object-cover rounded-lg shadow-sm border border-gray-100">
              </td>
              <td class="p-4 font-medium text-gray-800">{{ flower.name }}</td>
              <td class="p-4 text-pink-600 font-bold">\${{ flower.price }}</td>
              <td class="p-4">
                 <span class="bg-pink-100 text-pink-800 px-3 py-1 rounded-full text-sm font-medium">
                    {{ flower.category?.name || 'Uncategorized' }}
                 </span>
              </td>
              <td class="p-4">
                 <div class="flex justify-end space-x-2">
                    <button (click)="edit(flower)" class="p-2 text-gray-400 hover:text-indigo-600 transition-colors bg-white border border-gray-200 rounded-lg hover:border-indigo-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                        </svg>
                    </button>
                    <button (click)="delete(flower.id)" class="p-2 text-gray-400 hover:text-red-600 transition-colors bg-white border border-gray-200 rounded-lg hover:border-red-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                           <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 000-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd" />
                        </svg>
                    </button>
                 </div>
              </td>
            </tr>
            <tr *ngIf="flowers().length === 0">
               <td colspan="5" class="p-12 text-center text-gray-500">
                  No flowers found. Add your first flower to get started.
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
                     <h2 class="text-2xl font-bold mb-6 font-serif text-gray-900">{{ isEditing() ? 'Edit Flower' : 'Add New Flower' }}</h2>
                     <form [formGroup]="form" (ngSubmit)="save()">
                        <div class="space-y-4">
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
                              <input formControlName="name" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="Rose Bouquet">
                           </div>
                           <div class="grid grid-cols-2 gap-4">
                              <div>
                                 <label class="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
                                 <input type="number" formControlName="price" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="0.00">
                              </div>
                              <div>
                                 <label class="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                 <select formControlName="category" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-500 outline-none transition-shadow bg-white text-gray-900">
                                    <option value="">Select Category</option>
                                    <option *ngFor="let cat of categories()" [value]="cat.id">{{ cat.name }}</option>
                                 </select>
                              </div>
                           </div>
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
                              <textarea formControlName="description" rows="3" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-pink-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="Beautiful fresh roses..."></textarea>
                           </div>
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Flower Image</label>
                              
                              <!-- Image Preview -->
                              <div *ngIf="imagePreviewUrl || (isEditing() && currentImageUrl)" class="mb-2 relative w-full h-48 rounded-lg overflow-hidden border border-gray-200">
                                  <img [src]="imagePreviewUrl || currentImageUrl" class="w-full h-full object-cover">
                                  <button type="button" (click)="clearImage()" class="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-red-50 text-red-500">
                                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd" />
                                      </svg>
                                  </button>
                              </div>

                              <div *ngIf="!imagePreviewUrl && (!isEditing() || !currentImageUrl)" class="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:bg-gray-50 transition-colors cursor-pointer relative bg-white">
                                 <input type="file" (change)="onFileSelected($event)" accept="image/*" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer">
                                 <div class="space-y-1 text-center">
                                    <svg class="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                       <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                    <div class="flex text-sm text-gray-600 justify-center">
                                       <span class="font-medium text-pink-600 hover:text-pink-500">Upload a file</span>
                                       <p class="pl-1">or drag and drop</p>
                                    </div>
                                    <p class="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                                 </div>
                              </div>
                           </div>
                        </div>
                        <div class="bg-gray-50 -mx-6 -mb-4 mt-6 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl">
                           <button type="submit" [disabled]="form.invalid || isLoading()" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-pink-600 text-base font-medium text-white hover:bg-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                              {{ isEditing() ? 'Update Flower' : 'Save Flower' }}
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
export class FlowersManagementComponent implements OnInit {
  flowersService = inject(FlowersService);
  categoryService = inject(CategoryService);
  fb = inject(FormBuilder);
  
  flowers = signal<any[]>([]);
  categories = signal<any[]>([]);
  showModal = signal(false);
  isEditing = signal(false);
  isLoading = signal(false);
  currentId = signal<string | null>(null);
  selectedFile: File | null = null;
  imagePreviewUrl: string | null = null;
  currentImageUrl: string | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    price: [0, Validators.required],
    description: [''],
    category: ['', Validators.required],
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.flowersService.findAll().subscribe({
      next: (data) => this.flowers.set(data),
      error: (err) => console.error(err)
    });
    this.categoryService.getCategories().subscribe({
        next: (data) => this.categories.set(data),
        error: (err) => console.error(err)
    });
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
        this.selectedFile = file;
        
        // Create preview
        const reader = new FileReader();
        reader.onload = () => {
            this.imagePreviewUrl = reader.result as string;
        };
        reader.readAsDataURL(file);
    }
  }

  clearImage() {
      this.selectedFile = null;
      this.imagePreviewUrl = null;
      // Note: We don't clear currentImageUrl immediately as user might cancel
      // But if we wanted to support deleting the existing image, we'd need a flag
  }

  openModal() {
    this.isEditing.set(false);
    this.currentId.set(null);
    this.selectedFile = null;
    this.imagePreviewUrl = null;
    this.currentImageUrl = null;
    this.form.reset({ price: 0 });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  edit(flower: any) {
    this.isEditing.set(true);
    this.currentId.set(flower.id);
    this.selectedFile = null;
    this.imagePreviewUrl = null;
    this.currentImageUrl = flower.imageUrl;

    this.form.patchValue({
        name: flower.name,
        price: flower.price,
        description: flower.description,
        category: flower.category?.id || ''
    });
    this.showModal.set(true);
  }

  save() {
    if (this.form.valid) {
        this.isLoading.set(true);
        const formData = new FormData();
        formData.append('name', this.form.get('name')?.value || '');
        formData.append('price', this.form.get('price')?.value?.toString() || '0');
        formData.append('description', this.form.get('description')?.value || '');
        
        // Handle category mapping
        const catId = this.form.get('category')?.value;
        if(catId) {
            formData.append('category', catId);
        }

        if (this.selectedFile) {
            formData.append('image', this.selectedFile);
        }

        if (this.isEditing()) {
            this.flowersService.update(this.currentId()!, formData).subscribe({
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
            this.flowersService.create(formData).subscribe({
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
      if(confirm('Are you sure?')) {
          this.flowersService.delete(id).subscribe(() => this.loadData());
      }
  }
}
