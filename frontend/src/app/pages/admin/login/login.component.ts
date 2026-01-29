import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black px-4">
       <!-- Decorative Blobs -->
       <div class="absolute top-0 left-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
       <div class="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
       <div class="absolute -bottom-8 left-20 w-64 h-64 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>

       <div class="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md p-8 border border-white/20 relative z-10">
          <div class="text-center mb-8">
             <h1 class="text-3xl font-bold text-white font-serif mb-2">Admin Portal</h1>
             <p class="text-gray-400">Secure Access for Staff</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
             <div>
                <label for="username" class="block text-sm font-medium text-gray-300 mb-2">Username</label>
                <input 
                  type="text" 
                  id="username" 
                  formControlName="username"
                  class="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all duration-200 text-white placeholder-gray-500"
                  placeholder="Admin username"
                />
             </div>

             <div>
                <label for="password" class="block text-sm font-medium text-gray-300 mb-2">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  formControlName="password"
                  class="w-full px-4 py-3 rounded-xl bg-gray-800/50 border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/50 outline-none transition-all duration-200 text-white placeholder-gray-500"
                  placeholder="••••••••"
                />
             </div>

             <button 
                type="submit" 
                [disabled]="loginForm.invalid || isLoading()"
                class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
             >
                {{ isLoading() ? 'Authenticating...' : 'Access Dashboard' }}
             </button>
          </form>

          <div class="mt-8 text-center text-sm text-gray-500">
             Not an admin? 
             <a routerLink="/login" class="text-indigo-400 hover:text-indigo-300 font-bold transition-colors">Customer Login</a>
          </div>
       </div>
    </div>
  `,
  styles: [`
    .animate-blob { animation: blob 7s infinite; }
    .animation-delay-2000 { animation-delay: 2s; }
    .animation-delay-4000 { animation-delay: 4s; }
    @keyframes blob {
       0% { transform: translate(0px, 0px) scale(1); }
       33% { transform: translate(30px, -50px) scale(1.1); }
       66% { transform: translate(-20px, 20px) scale(0.9); }
       100% { transform: translate(0px, 0px) scale(1); }
    }
  `]
})
export class AdminLoginComponent {
  authService = inject(AuthService);
  fb = inject(FormBuilder);
  router = inject(Router);
  
  isLoading = signal(false);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading.set(true);
      this.authService.login(this.loginForm.value).subscribe({
        next: (res) => {
             this.authService.saveToken(res.access_token);
             this.router.navigate(['/dashboard']);
             this.isLoading.set(false);
        },
        error: (err) => {
           console.error(err);
           this.isLoading.set(false);
           alert('Login failed. Check your admin credentials.'); 
        }
      });
    }
  }
}
