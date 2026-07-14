import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-jobs-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Job Recommendations"
      description="Discover roles matched to your profile, readiness, and target industries with a cleaner application workflow."
      icon="work"
      [highlights]="['Role matching', 'Skill-fit screening', 'Experience filters', 'Application links']"
    />
  `
})
export class JobsPageComponent {}
