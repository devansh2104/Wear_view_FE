import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-container">
      <div class="form-card">
        <div class="text-center mb-8">
          <h2 style="font-size: 1.75rem; margin-bottom: 0.5rem; font-weight: 700;">Create Account</h2>
          <p style="color: var(--text-secondary);">Join us to explore premium fashion</p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
            <label for="username" class="form-label">Username</label>
            <input id="username" type="text" formControlName="username" class="form-input" placeholder="Enter username">
            <div *ngIf="registerForm.get('username')?.touched && registerForm.get('username')?.invalid" class="text-error">Username is required</div>
          </div>

          <div class="form-group">
            <label for="email" class="form-label">Email</label>
            <input id="email" type="email" formControlName="email" class="form-input" placeholder="Enter email">
            <div *ngIf="registerForm.get('email')?.touched && registerForm.get('email')?.invalid" class="text-error">Valid email is required</div>
          </div>
          
          <div class="form-group">
            <label for="password" class="form-label">Password</label>
            <input id="password" type="password" formControlName="password" class="form-input" placeholder="Enter password (min 6 chars)">
            <div *ngIf="registerForm.get('password')?.touched && registerForm.get('password')?.invalid" class="text-error">Min 6 characters required</div>
          </div>

          <div class="form-group">
            <label for="confirmPassword" class="form-label">Confirm Password</label>
            <input id="confirmPassword" type="password" formControlName="confirmPassword" class="form-input" placeholder="Confirm password">
            <div *ngIf="registerForm.errors?.['mismatch'] && registerForm.get('confirmPassword')?.touched" class="text-error">Passwords do not match</div>
          </div>

          <button type="submit" [disabled]="registerForm.invalid || isLoading" class="btn btn-primary w-full mt-4">
            {{ isLoading ? 'Registering...' : 'Sign Up' }}
          </button>
          
          <div class="text-center mt-4 text-sm" style="color: var(--text-secondary);">
             Already have an account? <a routerLink="/auth/login" class="link">Sign In</a>
          </div>
        </form>
      </div>
    </div>
  `
})
export class RegisterComponent {
  registerForm: FormGroup;
  isLoading = false;

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  constructor() {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required],
      role: ['USER']
    }, { validators: this.passwordMatchValidator });
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value
      ? null : { 'mismatch': true };
  }

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading = true;
      const { username, email, password, role } = this.registerForm.value;
      this.authService.register({ username, email, password, role }).subscribe({
        next: (msg) => {
          this.isLoading = false;
          alert('Registration successful! Please login.');
          this.router.navigate(['/auth/login']);
        },
        error: (err) => {
          this.isLoading = false;
          console.error('Registration failed', err);
          alert('Registration failed: ' + (err.error?.message || 'Unknown error'));
        }
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }
}
