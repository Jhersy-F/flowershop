import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AnnouncementsService } from '../../../services/announcements.service';

@Component({
  selector: 'app-announcements-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-6 p-6">
      <div class="flex justify-between items-center">
        <div>
           <h1 class="text-3xl font-serif text-gray-800">Announcements</h1>
           <p class="text-gray-500 mt-1">Manage system-wide announcements</p>
        </div>
        <button (click)="openModal()" class="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-all shadow-lg flex items-center gap-2 transform hover:-translate-y-0.5">
          <span class="text-xl">+</span> Add Announcement
        </button>
      </div>

      <!-- Table -->
      <div class="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
        <table class="w-full text-left">
          <thead class="bg-gray-50 border-b border-gray-100">
            <tr>
              <th class="p-4 font-semibold text-gray-600">Title</th>
              <th class="p-4 font-semibold text-gray-600">Content</th>
              <th class="p-4 font-semibold text-gray-600">Created At</th>
              <th class="p-4 font-semibold text-gray-600 text-right">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-50">
            <tr *ngFor="let item of announcements()" class="hover:bg-gray-50 transition-colors">
              <td class="p-4 font-medium text-gray-800">{{ item.title }}</td>
              <td class="p-4 text-gray-600 truncate max-w-xs">{{ item.content }}</td>
              <td class="p-4 text-gray-500 text-sm">
                 {{ item.createdAt | date:'medium' }}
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
            <tr *ngIf="announcements().length === 0">
               <td colspan="4" class="p-12 text-center text-gray-500">
                  No announcements found.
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
                     <h2 class="text-2xl font-bold mb-6 font-serif text-gray-900">{{ isEditing() ? 'Edit Announcement' : 'Post Announcement' }}</h2>
                     <form [formGroup]="form" (ngSubmit)="save()">
                        <div class="space-y-4">
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Title</label>
                              <input formControlName="title" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="Maintenance Notification">
                           </div>
                           <div>
                              <label class="block text-sm font-medium text-gray-700 mb-1">Content</label>
                              <textarea formControlName="content" rows="4" class="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 outline-none transition-shadow text-gray-900 bg-white" placeholder="System maintenance scheduled for..."></textarea>
                           </div>
                        </div>
                        <div class="bg-gray-50 -mx-6 -mb-4 mt-6 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse rounded-b-2xl">
                           <button type="submit" [disabled]="form.invalid || isLoading()" class="w-full inline-flex justify-center rounded-lg border border-transparent shadow-sm px-4 py-2 bg-purple-600 text-base font-medium text-white hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 sm:ml-3 sm:w-auto sm:text-sm disabled:opacity-50 disabled:cursor-not-allowed">
                              {{ isEditing() ? 'Update' : 'Post' }}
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
export class AnnouncementsManagementComponent implements OnInit {
  announcementsService = inject(AnnouncementsService);
  fb = inject(FormBuilder);
  
  announcements = signal<any[]>([]);
  showModal = signal(false);
  isEditing = signal(false);
  isLoading = signal(false);
  currentId = signal<string | null>(null);

  form = this.fb.group({
    title: ['', Validators.required],
    content: ['', Validators.required]
  });

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.announcementsService.findAll().subscribe({
      next: (data) => this.announcements.set(data),
      error: (err) => console.error(err)
    });
  }

  openModal() {
    this.isEditing.set(false);
    this.currentId.set(null);
    this.form.reset();
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
  }

  edit(item: any) {
    this.isEditing.set(true);
    this.currentId.set(item.id);
    this.form.patchValue({
        title: item.title,
        content: item.content
    });
    this.showModal.set(true);
  }

  save() {
    if (this.form.valid) {
        this.isLoading.set(true);
        if (this.isEditing()) {
            this.announcementsService.update(this.currentId()!, this.form.value).subscribe({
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
            this.announcementsService.create(this.form.value).subscribe({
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
      if(confirm('Are you sure you want to delete this announcement?')) {
          this.announcementsService.delete(id).subscribe(() => this.loadData());
      }
  }
}
