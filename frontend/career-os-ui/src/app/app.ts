import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: '<router-outlet />'
})
export class App {
  private readonly authService = inject(AuthService);

  constructor() {
    this.authService.hydrateUser().subscribe();
  }
}
