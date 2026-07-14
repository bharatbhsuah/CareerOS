import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { APP_NAME } from '../../core/constants/app.constants';
import { CurrentUserService } from '../../core/services/current-user.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, MatButtonModule, MatIconModule, MatToolbarModule],
  template: `
    <mat-toolbar color="primary" class="header-toolbar">
      <button mat-icon-button type="button" (click)="menuToggled.emit()">
        <mat-icon>menu</mat-icon>
      </button>

      <a routerLink="/dashboard" class="brand">{{ appName }}</a>

      <span class="spacer"></span>

      <div class="user-pill" *ngIf="currentUserService.user() as user">
        <span>{{ user.first_name }} {{ user.last_name }}</span>
      </div>
    </mat-toolbar>
  `,
  styles: `
    .header-toolbar {
      position: sticky;
      top: 0;
      z-index: 20;
      background: linear-gradient(90deg, #0f4c81, #1e88e5);
      color: #fff;
    }

    .brand {
      color: inherit;
      text-decoration: none;
      font-size: 1.1rem;
      font-weight: 700;
      margin-left: 0.75rem;
    }

    .spacer {
      flex: 1;
    }

    .user-pill {
      padding: 0.45rem 0.85rem;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.15);
    }
  `
})
export class HeaderComponent {
  @Output() readonly menuToggled = new EventEmitter<void>();

  protected readonly appName = APP_NAME;
  protected readonly currentUserService = inject(CurrentUserService);
}
