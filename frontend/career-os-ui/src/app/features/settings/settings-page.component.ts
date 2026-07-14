import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Settings"
      description="Control account preferences, security details, and configuration options across CareerOS."
      icon="settings"
      [highlights]="['Account controls', 'Security preferences', 'Notification settings', 'Platform configuration']"
    />
  `
})
export class SettingsPageComponent {}
