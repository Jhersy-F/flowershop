import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-white px-4">
       <!-- Decorative Blobs (Reused for consistency) -->
       <div class="absolute bottom-0 right-0 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
       <div class="absolute top-0 left-0 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>

       <div class="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md p-8 border border-white/50 relative z-10 my-8">
          <div class="text-center mb-8">
             <h1 class="text-3xl font-bold text-gray-800 font-serif mb-2">Create Account</h1>
             <p class="text-gray-500">Join Flowershop today</p>
          </div>

          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-5">
             <div class="grid grid-cols-2 gap-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" formControlName="firstName" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="John" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" formControlName="lastName" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="Doe" />
                </div>
             </div>

             <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input type="text" formControlName="username" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="johndoe" />
             </div>

             <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input type="password" formControlName="password" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="••••••••" />
             </div>
             
             <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Address</label>
                <input type="text" formControlName="address" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="123 Flower St" />
             </div>
             
             <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Contact Number</label>
                <input type="text" formControlName="contactNumber" class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all" placeholder="+1 234 567 890" />
             </div>

             <button 
                type="submit" 
                [disabled]="registerForm.invalid || isLoading()"
                class="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
             >
                {{ isLoading() ? 'Creating Account...' : 'Sign Up' }}
             </button>
          </form>

          <div class="mt-8 text-center text-sm text-gray-500">
             Already have an account? 
             <a routerLink="/login" class="text-pink-600 hover:text-pink-700 font-bold transition-colors">Sign In</a>
          </div>
       </div>
    </div>
  `,
  styles: [`
    .animate-blob { animation: blob 7s infinite; }
    .animation-delay-2000 { animation-delay: 2s; }
    @keyframes blob {
       0% { transform: translate(0px, 0px) scale(1); }
       33% { transform: translate(30px, -50px) scale(1.1); }
       66% { transform: translate(-20px, 20px) scale(0.9); }
       100% { transform: translate(0px, 0px) scale(1); }
    }
  `]
})
export class RegisterComponent {
  authService = inject(AuthService);
  fb = inject(FormBuilder);
  
  isLoading = signal(false);

  registerForm = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    password: ['', Validators.required],
    address: ['', Validators.required],
    contactNumber: ['', Validators.required]
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);
      // Construct user object (might need role=customer default from backend)
      this.authService.register(this.registerForm.value).subscribe({
        next: () => {
           this.isLoading.set(false);
           alert('Registration successful! Please login.');
           // Navigate to login handled by user click or auto?
        },
        error: (err) => {
           console.error(err);
           this.isLoading.set(false);
           alert('Registration failed');
        }
      });
    }
  }
}
