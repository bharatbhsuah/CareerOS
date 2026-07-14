import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-career-assessment-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Career Assessment"
      description="Evaluate aptitude, interests, and readiness to uncover aligned career directions and development opportunities."
      icon="quiz"
      [highlights]="['Interest mapping', 'Strength signals', 'Readiness scores', 'Actionable recommendations']"
    />
  `
})
export class CareerAssessmentPageComponent {}
