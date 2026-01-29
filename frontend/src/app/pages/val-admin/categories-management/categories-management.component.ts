import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Category, CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-categories-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './categories-management.html',
  styleUrl: './categories-management.css',
})
export class CategoriesManagementComponent implements OnInit {
  categoryService: CategoryService = inject(CategoryService);
  fb = inject(FormBuilder);

  categories = signal<Category[]>([]);
  isLoading = signal(false);
  showModal = signal(false);
  isEditing = signal(false);
  currentCategoryId = signal<string | null>(null);

  categoryForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    description: ['']
  });

  ngOnInit() {
    this.loadCategories();
  }

  loadCategories() {
    this.isLoading.set(true);
    this.categoryService.getCategories().subscribe({
      next: (data: Category[]) => {
        this.categories.set(data);
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  openAddModal() {
    this.isEditing.set(false);
    this.currentCategoryId.set(null);
    this.categoryForm.reset();
    this.showModal.set(true);
  }

  openEditModal(category: Category) {
    this.isEditing.set(true);
    this.currentCategoryId.set(category.id!);
    this.categoryForm.patchValue({
      name: category.name,
      description: category.description
    });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.categoryForm.reset();
  }

  onSubmit() {
    if (this.categoryForm.invalid) return;

    const categoryData = this.categoryForm.value;
    this.isLoading.set(true);

    if (this.isEditing()) {
      this.categoryService.updateCategory(this.currentCategoryId()!, categoryData).subscribe({
        next: () => {
          this.loadCategories();
          this.closeModal();
        },
        error: (err: any) => {
          console.error(err);
          this.isLoading.set(false);
        }
      });
    } else {
      this.categoryService.createCategory(categoryData).subscribe({
        next: () => {
          this.loadCategories();
          this.closeModal();
        },
        error: (err: any) => {
          console.error(err);
          this.isLoading.set(false);
        }
      });
    }
  }

  deleteCategory(id: string) {
    if (confirm('Are you sure you want to delete this category?')) {
      this.isLoading.set(true);
      this.categoryService.deleteCategory(id).subscribe({
        next: () => {
          this.loadCategories();
        },
        error: (err: any) => {
           console.error(err);
           this.isLoading.set(false);
        }
      });
    }
  }
}
