import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { APP_NAME } from '../../core/constants/app.constants';
import { CurrentUserService } from '../../core/services/current-user.service';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, FeatureShellComponent],
  template: `
    <app-feature-shell
      title="CareerOS Dashboard"
      description="Monitor progress across assessments, skills, learning paths, job matches, and institution-wide engagement in one place."
      icon="space_dashboard"
      [highlights]="[
        'Career momentum tracking',
        'Weekly skill growth snapshots',
        'Assessment completion trends',
        'Institution and admin oversight'
      ]"
    />

    <section class="page-grid">
      <mat-card class="glass-card stat-card">
        <mat-card-content>
          <p>Welcome</p>
          <h3>{{ currentUserName }}</h3>
          <span>{{ appName }} is ready for your next career milestone.</span>
        </mat-card-content>
      </mat-card>

      <mat-card class="glass-card stat-card">
        <mat-card-content>
          <p>Recommended Focus</p>
          <h3>Career Roadmap</h3>
          <span>Clarify your next role, target timeline, and learning checkpoints.</span>
        </mat-card-content>
      </mat-card>
    </section>
  `,
  styles: `
    .stat-card mat-card-content {
      display: grid;
      gap: 0.4rem;
      min-height: 170px;
    }

    p {
      margin: 0;
      color: #607388;
    }
  `
})
export class DashboardPageComponent {
  private readonly currentUserService = inject(CurrentUserService);
  private readonly currentUser = this.currentUserService.user();

  protected readonly appName = APP_NAME;
  protected readonly currentUserName = this.currentUser?.first_name || 'CareerOS Member';
}
