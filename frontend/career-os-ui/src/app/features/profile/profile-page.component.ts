import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CurrentUserService } from '../../core/services/current-user.service';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, MatCardModule, FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Profile"
      description="Maintain a complete professional identity with your goals, location, education, and strengths visible across CareerOS."
      icon="person"
      [highlights]="['Academic background', 'Work experience', 'Career interests', 'Personal branding']"
    />

    <mat-card class="glass-card">
      <mat-card-content>
        <h3>{{ userName }}</h3>
        <p>{{ userEmail }}</p>
        <p>{{ userHeadline }}</p>
      </mat-card-content>
    </mat-card>
  `
})
export class ProfilePageComponent {
  private readonly currentUserService = inject(CurrentUserService);

  protected get userName(): string {
    const user = this.currentUserService.user();
    return `${user?.first_name || 'CareerOS'} ${user?.last_name || 'User'}`;
  }

  protected get userEmail(): string {
    return this.currentUserService.user()?.email || 'Signed-in account';
  }

  protected get userHeadline(): string {
    return (
      this.currentUserService.user()?.profile?.headline ||
      'Build your story and goals here.'
    );
  }
}
