import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-interview-preparation-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Interview Preparation"
      description="Prepare with role-based questions, answer guidance, and practice categories aligned to your target path."
      icon="record_voice_over"
      [highlights]="['Role-specific practice', 'Difficulty levels', 'Answer guidance', 'Confidence building']"
    />
  `
})
export class InterviewPreparationPageComponent {}
