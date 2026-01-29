import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Branch, BranchService } from '../../../services/branch.service';

@Component({
  selector: 'app-branches-management',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './branches-management.html',
  styleUrl: './branches-management.css',
})
export class BranchesManagementComponent implements OnInit {
  branchService = inject(BranchService);
  fb = inject(FormBuilder);

  branches = signal<Branch[]>([]);
  isLoading = signal(false);
  showModal = signal(false);
  isEditing = signal(false);
  currentBranchId = signal<string | null>(null);

  branchForm: FormGroup = this.fb.group({
    name: ['', Validators.required],
    address: ['', Validators.required],
    contactNumber: ['', Validators.required]
  });

  ngOnInit() {
    this.loadBranches();
  }

  loadBranches() {
    this.isLoading.set(true);
    this.branchService.getBranches().subscribe({
      next: (data) => {
        this.branches.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error(err);
        this.isLoading.set(false);
      }
    });
  }

  openAddModal() {
    this.isEditing.set(false);
    this.currentBranchId.set(null);
    this.branchForm.reset();
    this.showModal.set(true);
  }

  openEditModal(branch: Branch) {
    this.isEditing.set(true);
    this.currentBranchId.set(branch.id!);
    this.branchForm.patchValue({
      name: branch.name,
      address: branch.address,
      contactNumber: branch.contactNumber
    });
    this.showModal.set(true);
  }

  closeModal() {
    this.showModal.set(false);
    this.branchForm.reset();
  }

  onSubmit() {
    if (this.branchForm.invalid) return;

    const branchData = this.branchForm.value;
    this.isLoading.set(true);

    if (this.isEditing()) {
      this.branchService.updateBranch(this.currentBranchId()!, branchData).subscribe({
        next: () => {
          this.loadBranches();
          this.closeModal();
        },
        error: (err) => {
          console.error(err);
          this.isLoading.set(false);
        }
      });
    } else {
      this.branchService.createBranch(branchData).subscribe({
        next: () => {
          this.loadBranches();
          this.closeModal();
        },
        error: (err) => {
          console.error(err);
          this.isLoading.set(false);
        }
      });
    }
  }

  deleteBranch(id: string) {
    if (confirm('Are you sure you want to delete this branch?')) {
      this.isLoading.set(true);
      this.branchService.deleteBranch(id).subscribe({
        next: () => {
          this.loadBranches();
        },
        error: (err) => {
           console.error(err);
           this.isLoading.set(false);
        }
      });
    }
  }
}
