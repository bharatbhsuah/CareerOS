import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-feature-shell',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  template: `
    <section class="page-shell">
      <div class="page-hero">
        <p class="eyebrow">{{ eyebrow }}</p>
        <h1>{{ title }}</h1>
        <p>{{ description }}</p>
      </div>

      <div class="page-grid">
        @for (item of highlights; track item) {
          <mat-card class="glass-card feature-card">
            <mat-card-content>
              <mat-icon>{{ icon }}</mat-icon>
              <h3>{{ item }}</h3>
            </mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
  styles: `
    .eyebrow {
      margin: 0 0 0.5rem;
      text-transform: uppercase;
      letter-spacing: 0.14em;
      opacity: 0.75;
      font-size: 0.78rem;
    }

    h1 {
      margin: 0 0 0.5rem;
      font-size: clamp(2rem, 4vw, 3rem);
    }

    .feature-card mat-card-content {
      display: grid;
      gap: 0.75rem;
      min-height: 140px;
    }

    .feature-card mat-icon {
      color: #1e88e5;
    }
  `
})
export class FeatureShellComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) description!: string;
  @Input() eyebrow = 'CareerOS Workspace';
  @Input() icon = 'insights';
  @Input() highlights: string[] = [];
}
