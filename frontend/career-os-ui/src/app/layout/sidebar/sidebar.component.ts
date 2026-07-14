import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { APP_NAME, NAV_ITEMS } from '../../core/constants/app.constants';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, MatIconModule],
  template: `
    <aside class="sidebar">
      <div class="brand-block">
        <p>Platform</p>
        <h2>{{ appName }}</h2>
      </div>

      <nav class="nav-links">
        @for (item of navItems; track item.route) {
          <a [routerLink]="item.route" routerLinkActive="active" class="nav-link">
            <mat-icon>{{ item.icon }}</mat-icon>
            <span>{{ item.label }}</span>
          </a>
        }
      </nav>
    </aside>
  `,
  styles: `
    .sidebar {
      height: 100%;
      padding: 1.25rem 1rem;
      background: linear-gradient(180deg, #0d1b2a 0%, #12385c 100%);
      color: #fff;
    }

    .brand-block {
      padding: 0.75rem;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.08);
      margin-bottom: 1rem;
    }

    .brand-block p,
    .brand-block h2 {
      margin: 0;
    }

    .nav-links {
      display: grid;
      gap: 0.35rem;
    }

    .nav-link {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      padding: 0.8rem 0.9rem;
      border-radius: 14px;
      color: rgba(255, 255, 255, 0.84);
      text-decoration: none;
      transition: background-color 0.2s ease, transform 0.2s ease;
    }

    .nav-link:hover,
    .nav-link.active {
      background: rgba(255, 255, 255, 0.14);
      color: #fff;
      transform: translateX(2px);
    }
  `
})
export class SidebarComponent {
  protected readonly appName = APP_NAME;
  protected readonly navItems = NAV_ITEMS;
}
