import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-purple-50 to-white px-4">
       <!-- Decorative Blobs -->
       <div class="absolute top-0 left-0 w-64 h-64 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob"></div>
       <div class="absolute top-0 right-0 w-64 h-64 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
       <div class="absolute -bottom-8 left-20 w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>

       <div class="bg-white/80 backdrop-blur-lg rounded-2xl shadow-2xl w-full max-w-md p-8 border border-white/50 relative z-10 transition-all hover:shadow-pink-200/50">
          <div class="text-center mb-8">
             <h1 class="text-3xl font-bold text-gray-800 font-serif mb-2">Welcome Back</h1>
             <p class="text-gray-500">Sign in to Flowershop</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-6">
             <div>
                <label for="username" class="block text-sm font-medium text-gray-700 mb-2">Username</label>
                <input 
                  type="text" 
                  id="username" 
                  formControlName="username"
                  class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400"
                  placeholder="Enter your username"
                />
             </div>

             <div>
                <label for="password" class="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  formControlName="password"
                  class="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all duration-200 text-gray-800 placeholder-gray-400"
                  placeholder="••••••••"
                />
             </div>

             <div class="flex items-center justify-between text-sm">
                <a href="#" class="text-pink-600 hover:text-pink-700 font-medium transition-colors">Forgot password?</a>
             </div>

             <button 
                type="submit" 
                [disabled]="loginForm.invalid || isLoading()"
                class="w-full bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold py-3 rounded-xl shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
             >
                {{ isLoading() ? 'Signing in...' : 'Sign In' }}
             </button>
          </form>

          <div class="mt-8 text-center text-sm text-gray-500">
             Don't have an account? 
             <a routerLink="/register" class="text-pink-600 hover:text-pink-700 font-bold transition-colors">Create Account</a>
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
export class LoginComponent {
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
            this.router.navigate(['/shop']); // TODO: Ensure shop route exists or default to dashboard for now if shop not ready
             this.isLoading.set(false);
        },
        error: (err) => {
           console.error(err);
           this.isLoading.set(false);
           alert('Login failed'); 
        }
      });
    }
  }
}
