import { RegistrationParams } from '@/modules/auth/domain/usecases';
import { ButtonComponent } from '@/shared/components/atoms/button/button.component';
import { InputFieldComponent } from '@/shared/components/molecules/input-field/input-field.component';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'sign-up-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputFieldComponent,
    MatProgressSpinnerModule
  ],
  standalone: true,
  templateUrl: './sign-up-form.component.html',
  styleUrl: './sign-up-form.component.scss'
})
export class SignUpFormComponent {
  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() formSubmit = new EventEmitter<RegistrationParams>();
  
  signUpForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.signUpForm = this.fb.group({
      name: [''],
      email: [''],
      password: [''],
      confirmPassword: ['']
    });
  }

  get passwordControl(): FormControl {
    return this.signUpForm.get('password') as FormControl;
  }
  
  onSubmit(): void {
    console.log('Form submitted:', this.signUpForm.value);
    
    if (this.signUpForm.valid && !this.loading) {
      this.formSubmit.emit(this.signUpForm.value);
    } else {
      this.signUpForm.markAllAsTouched();
    }
  }
}
