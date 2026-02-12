import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="form-card">
        <div class="text-center mb-8">
          <h2 style="font-size: 1.75rem; margin-bottom: 0.5rem; font-weight: 700;">Welcome Back</h2>
          <p style="color: var(--text-secondary);">Sign in to access your account</p>
        </div>

        <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
            <label for="username" class="form-label">Username</label>
            <input id="username" type="text" formControlName="username" class="form-input" placeholder="Enter your username">
            <div *ngIf="loginForm.get('username')?.touched && loginForm.get('username')?.invalid" class="text-error">Username is required</div>
          </div>
          
          <div class="form-group">
            <label for="password" class="form-label">Password</label>
            <input id="password" type="password" formControlName="password" class="form-input" placeholder="Enter your password">
            <div *ngIf="loginForm.get('password')?.touched && loginForm.get('password')?.invalid" class="text-error">Password is required</div>
          </div>

          <div style="display: flex; justify-content: flex-end; margin-bottom: 1.5rem;">
            <a href="#" class="link text-sm">Forgot password?</a>
          </div>

          <button type="submit" [disabled]="loginForm.invalid || isLoading" class="btn btn-primary w-full">
            {{ isLoading ? 'Signing in...' : 'Sign in' }}
          </button>
          
          <div class="text-center mt-4 text-sm" style="color: var(--text-secondary);">
             Don't have an account? <a routerLink="/auth/register" class="link">Sign Up</a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.isLoading = true;
      const { username, password } = this.loginForm.value;
      this.authService.login({ username, password }).subscribe({
        next: () => {
          this.isLoading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Login failed', err);
          alert('Login failed: ' + (err.error?.message || 'Unknown error'));
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }
}
