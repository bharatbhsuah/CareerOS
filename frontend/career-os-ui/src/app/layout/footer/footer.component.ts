import { Component } from '@angular/core';
import { APP_NAME } from '../../core/constants/app.constants';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <span>{{ appName }} helps students and professionals plan career growth with clarity.</span>
    </footer>
  `,
  styles: `
    .footer {
      padding: 1rem 1.25rem 2rem;
      color: #5f6f82;
      font-size: 0.92rem;
    }
  `
})
export class FooterComponent {
  protected readonly appName = APP_NAME;
}
