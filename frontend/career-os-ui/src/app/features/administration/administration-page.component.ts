import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-administration-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Administration Panel"
      description="Oversee users, roles, institutions, and system operations with a focused admin workspace."
      icon="admin_panel_settings"
      [highlights]="['Role governance', 'Organization management', 'Platform oversight', 'Operational visibility']"
    />
  `
})
export class AdministrationPageComponent {}
