import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AuthService } from '../../core/services/auth.service';
import { FooterComponent } from '../footer/footer.component';
import { HeaderComponent } from '../header/header.component';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    HeaderComponent,
    SidebarComponent,
    FooterComponent
  ],
  template: `
    <mat-sidenav-container class="layout-shell">
      <mat-sidenav #drawer mode="side" [opened]="true" class="layout-sidebar">
        <app-sidebar />
      </mat-sidenav>

      <mat-sidenav-content>
        <app-header (menuToggled)="drawer.toggle()" />

        <main class="layout-content">
          <div class="content-actions">
            <button mat-stroked-button type="button" (click)="logout()">
              <mat-icon>logout</mat-icon>
              Logout
            </button>
          </div>

          <router-outlet />
        </main>

        <app-footer />
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: `
    .layout-shell {
      min-height: 100vh;
    }

    .layout-sidebar {
      width: 290px;
      border-right: none;
    }

    .layout-content {
      padding: 1.5rem;
    }

    .content-actions {
      display: flex;
      justify-content: flex-end;
      margin-bottom: 1rem;
    }

    @media (max-width: 960px) {
      .layout-sidebar {
        width: 260px;
      }
    }
  `
})
export class MainLayoutComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  async logout(): Promise<void> {
    this.authService.logout();
    await this.router.navigateByUrl('/login');
  }
}
