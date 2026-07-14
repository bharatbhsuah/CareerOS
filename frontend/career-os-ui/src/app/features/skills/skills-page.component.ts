import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-skills-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Skills Management"
      description="Track capability maturity, identify gaps, and organize upskilling priorities with clarity."
      icon="psychology"
      [highlights]="['Skill inventory', 'Gap analysis', 'Target proficiency', 'Industry alignment']"
    />
  `
})
export class SkillsPageComponent {}
