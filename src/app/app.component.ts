import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  template: '<router-outlet></router-outlet>',
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
      min-height: 100vh;
      overflow-x: hidden;
      background-color: var(--color-background);
    }
  `,
  standalone: true,
  imports: [RouterOutlet],
})
export class AppComponent {
  /**
     * Constructor
     */
  constructor() {}
}
