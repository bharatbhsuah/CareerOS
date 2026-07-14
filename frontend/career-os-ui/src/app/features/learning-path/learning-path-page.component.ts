import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-learning-path-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Learning Paths"
      description="Curate guided development programs for students, professionals, and institutional cohorts."
      icon="school"
      [highlights]="['Structured modules', 'Difficulty levels', 'Estimated duration', 'Completion progress']"
    />
  `
})
export class LearningPathPageComponent {}
