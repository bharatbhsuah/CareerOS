import { Component } from '@angular/core';
import { FeatureShellComponent } from '../../shared/components/feature-shell.component';

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [FeatureShellComponent],
  template: `
    <app-feature-shell
      title="Notifications"
      description="Keep members informed about tasks, milestones, learning updates, and institutional announcements."
      icon="notifications"
      [highlights]="['Unread tracking', 'Personal reminders', 'Platform alerts', 'Administrative communication']"
    />
  `
})
export class NotificationsPageComponent {}
