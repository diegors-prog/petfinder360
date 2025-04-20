import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { PetInputComponent } from '../../atoms/pet-input/pet-input.component';

@Component({
  selector: 'pet-form-field',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PetInputComponent
  ],
  templateUrl: './pet-form-field.component.html',
  styleUrl: './pet-form-field.component.scss'
})
export class PetFormFieldComponent {
  @Input() label = '';
  @Input() required = false;
  @Input() control!: FormControl;
  @Input() type = 'text';
  @Input() placeholder = '';
  @Input() helpText = '';

  get isInvalid(): boolean {
    return this.control?.invalid && (this.control?.dirty || this.control?.touched);
  }

  get errorMessage(): string {
    if (this.control?.errors?.['required']) {
      return 'Este campo é obrigatório';
    }
    if (this.control?.errors?.['email']) {
      return 'Email inválido';
    }
    if (this.control?.errors?.['minlength']) {
      return `Mínimo de ${this.control.errors['minlength'].requiredLength} caracteres`;
    }
    if (this.control?.errors?.['pattern']) {
      return 'Formato inválido';
    }
    return 'Campo inválido';
  }
}
