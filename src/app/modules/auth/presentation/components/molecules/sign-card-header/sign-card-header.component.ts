import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sign-card-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './sign-card-header.component.html',
  styleUrl: './sign-card-header.component.scss'
})
export class SignCardHeaderComponent {
  @Input() title: string = '';
  @Input() subtitle: string = '';
  @Input() linkText: string = '';
}
