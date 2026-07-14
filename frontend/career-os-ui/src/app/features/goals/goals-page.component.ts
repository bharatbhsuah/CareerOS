import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-goals-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Career Goals"
      description="Organize short-term and long-term objectives with measurable progress, deadlines, and ownership."
      icon="flag"
      [highlights]="['Goal timelines', 'Status tracking', 'Progress percentages', 'Focused accountability']"
    />
  `
})
export class GoalsPageComponent {}
