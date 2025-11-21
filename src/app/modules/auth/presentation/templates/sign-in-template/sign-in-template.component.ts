import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthenticationParams } from '@/modules/auth/domain/usecases';
import { SignInFormComponent } from '../../components/organisms/sign-in-form/sign-in-form.component';
import { SignCardHeaderComponent } from '../../components/molecules/sign-card-header/sign-card-header.component';

@Component({
  selector: 'sign-in-template',
  imports: [CommonModule, RouterLink, SignInFormComponent, SignCardHeaderComponent],
  standalone: true,
  templateUrl: './sign-in-template.component.html',
  styleUrl: './sign-in-template.component.scss'
})
export class SignInTemplateComponent {
  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() login = new EventEmitter<AuthenticationParams>();
  @Output() rememberMe = new EventEmitter<{ isRemembered: boolean, formValue: AuthenticationParams }>();

  @Input() formValueCached?: AuthenticationParams;
  
  onFormSubmit(formData: AuthenticationParams): void {
    this.login.emit(formData);
  }

  onRememberMe(remember: { isRemembered: boolean, formValue: AuthenticationParams }): void {
    this.rememberMe.emit(remember);
  }
}
