import { MatCheckbox, MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { AuthenticationParams } from '@/modules/auth/domain/usecases';
import { ButtonComponent } from '@/shared/components/atoms/button/button.component';
import { InputFieldComponent } from '@/shared/components/molecules/input-field/input-field.component';
import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sign-in-form',
  standalone: true,
  imports: [
    RouterLink,
    CommonModule,
    ReactiveFormsModule,
    ButtonComponent,
    InputFieldComponent,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './sign-in-form.component.html',
  styleUrls: ['./sign-in-form.component.scss']
})
export class SignInFormComponent implements OnInit, AfterViewInit {
  @ViewChild('rememberMeCheckbox') rememberMeCheckbox?: MatCheckbox;

  @Input() loading = false;
  @Input() errorMessage = '';
  @Output() formSubmit = new EventEmitter<AuthenticationParams>();
  @Output() rememberMe = new EventEmitter<{ isRemembered: boolean, formValue: AuthenticationParams }>();
  
  @Input() formValueCached?: AuthenticationParams;

  signInForm: FormGroup;
  
  constructor(private fb: FormBuilder) {
    this.signInForm = this.fb.group({
      email: [''],
      password: ['']
    });
  }
  
  ngOnInit(): void {
    if (this.formValueCached) {
      this.signInForm.patchValue(this.formValueCached);
    }
  }

  ngAfterViewInit(): void {
    if (this.formValueCached) {
      this.rememberMeCheckbox ? this.rememberMeCheckbox.checked = true : false;
    }
  }
  
  onSubmit(): void {
    if (this.signInForm.valid && !this.loading) {
      this.formSubmit.emit(this.signInForm.value);
    } else {
      this.signInForm.markAllAsTouched();
    }
  }

  onRememberMeChange(event: MatCheckboxChange): void {
    this.rememberMe.emit({
      isRemembered: event.checked,
      formValue: this.signInForm.value
    });
  }
}
