import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-resume-builder-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Resume Builder"
      description="Create polished resumes that reflect your goals, strengths, and measurable progress."
      icon="description"
      [highlights]="['Template selection', 'Structured resume data', 'Default resume management', 'Export-ready content']"
    />
  `
})
export class ResumeBuilderPageComponent {}
