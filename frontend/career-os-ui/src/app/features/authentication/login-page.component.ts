import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ToastrService } from 'ngx-toastr';
import { APP_NAME } from '../../core/constants/app.constants';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule
  ],
  template: `
    <section class="auth-page">
      <div class="auth-copy">
        <p class="eyebrow">Career Growth Platform</p>
        <h1>{{ appName }}</h1>
        <p>
          A modern workspace for students, professionals, institutions, and
          administrators to assess, plan, and accelerate career progress.
        </p>
      </div>

      <mat-card class="glass-card auth-card">
        <mat-card-content>
          <h2>Sign in to CareerOS</h2>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput formControlName="email" type="email" />
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Password</mat-label>
              <input matInput formControlName="password" type="password" />
            </mat-form-field>

            <button mat-flat-button color="primary" class="w-100" type="submit">
              Login
            </button>
          </form>

          <div class="auth-links">
            <a routerLink="/register">Create an account</a>
            <a routerLink="/forgot-password">Forgot password?</a>
          </div>
        </mat-card-content>
      </mat-card>
    </section>
  `,
  styles: `
    .auth-page {
      min-height: 100vh;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
      gap: 2rem;
      align-items: center;
      padding: 2rem;
    }

    .auth-copy h1 {
      font-size: clamp(3rem, 8vw, 5rem);
      margin: 0 0 0.75rem;
      color: #0f4c81;
    }

    .eyebrow {
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: #1e88e5;
      font-weight: 700;
    }

    .auth-card {
      max-width: 460px;
      justify-self: end;
    }

    form {
      display: grid;
      gap: 1rem;
      margin-top: 1rem;
    }

    .auth-links {
      display: flex;
      justify-content: space-between;
      margin-top: 1rem;
      font-size: 0.95rem;
    }

    @media (max-width: 900px) {
      .auth-card {
        justify-self: stretch;
        max-width: unset;
      }
    }
  `
})
export class LoginPageComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly toastr = inject(ToastrService);
  private readonly router = inject(Router);

  protected readonly appName = APP_NAME;
  protected readonly form = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.authService.login(this.form.getRawValue()).subscribe({
      next: async () => {
        this.toastr.success('Welcome back to CareerOS');
        await this.router.navigateByUrl('/dashboard');
      }
    });
  }
}
