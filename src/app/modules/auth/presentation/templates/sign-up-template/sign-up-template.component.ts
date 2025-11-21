import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SignUpFormComponent } from '../../components/organisms/sign-up-form/sign-up-form.component';
import { RegistrationParams } from '@/modules/auth/domain/usecases';

@Component({
  selector: 'sign-up-template',
  imports: [CommonModule, RouterLink, SignUpFormComponent],
  standalone: true,
  templateUrl: './sign-up-template.component.html',
  styleUrl: './sign-up-template.component.scss'
})
export class SignUpTemplateComponent {
  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() register = new EventEmitter<RegistrationParams>();
    
  onFormSubmit(formData: RegistrationParams): void {
    this.register.emit(formData);
  }
}
