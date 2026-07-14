import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-career-roadmap-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Career Roadmap"
      description="Translate career ambition into phased milestones, targeted skills, and deadlines that keep growth tangible."
      icon="route"
      [highlights]="['Target roles', 'Milestone planning', 'Priority actions', 'Progress checkpoints']"
    />
  `
})
export class CareerRoadmapPageComponent {}
