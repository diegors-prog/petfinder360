import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'pet-button',
  imports: [],
  standalone: true,
  templateUrl: './pet-button.component.html',
  styleUrl: './pet-button.component.scss'
})
export class PetButtonComponent {
  @Input() variant: 'primary' | 'secondary' | 'outline' | 'text' = 'primary';
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  
  @Output() buttonClick = new EventEmitter<MouseEvent>();
  
  onClick(event: MouseEvent): void {
    if (!this.disabled) {
      this.buttonClick.emit(event);
    }
  }
}
