import { Component, Input, forwardRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  ControlValueAccessor, 
  FormControl, 
  NG_VALUE_ACCESSOR, 
  ReactiveFormsModule,
  Validators 
} from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { confirmPasswordValidator, strongPasswordValidator } from '@/shared/validators/default-validators';
import { ErrorMessageService } from '@/shared/services/error-messege.service';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

export interface ErrorMessage {
  type: string;
  message: string;
}

@Component({
  selector: 'input-field',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatButtonModule
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputFieldComponent),
      multi: true
    }
  ],
  templateUrl: './input-field.component.html',
  styleUrls: ['./input-field.component.scss']
})
export class InputFieldComponent implements OnInit, ControlValueAccessor {
  // Input properties
  @Input() label = '';
  @Input() placeholder = '';
  @Input() hint = '';
  @Input() appearance: 'outline' | 'fill' = 'outline';
  @Input() floatLabel: 'always' | 'auto' = 'auto';
  @Input() inputId = '';
  @Input() type: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' = 'text';
  @Input() required = false;
  @Input() readonly = false;
  @Input() ariaLabel = '';
  @Input() ariaDescribedBy = '';
  @Input() autocomplete = 'off';
  @Input() errorMessages: ErrorMessage[] = [];
  @Input() maxLength?: number;
  @Input() minLength?: number;
  @Input() applyStrongPasswordValidator? = false;
  @Input() confirmPasswordControl?: FormControl;
  @Input() iconName?: string;
  // Internal control
  internalControl = new FormControl('');

  passwordVisible = false;

  constructor(private errorMessageService: ErrorMessageService) {}
  
  // Implementação do ControlValueAccessor
  onChange: any = () => {};
  onTouched: any = () => {};
  
  ngOnInit(): void {
    this.generateInputId();
    this.setupValidators();
    this.subscribeToValueChanges();
  }  
  
  // ControlValueAccessor implementation
  writeValue(value: any): void {
    this.internalControl.setValue(value, { emitEvent: false });
  }
  
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }
  
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
  
  setDisabledState(isDisabled: boolean): void {
    isDisabled ? this.internalControl.disable() : this.internalControl.enable();
  }
  
  /**
   * Gets the appropriate error message based on the control's errors and provided error messages
   */
  getErrorMessage(): string {
    return this.errorMessageService.getFieldErrorMessage(this.internalControl.errors, this.errorMessages);
  }

  /**
   * Private methods
   */
  private generateInputId(): void {
    if (!this.inputId) {
      this.inputId = `input-${Math.random().toString(36).substring(2, 9)}`;
    }
  }
  
  private setupValidators(): void {
    const validators = [];
  
    if (this.required) {
      validators.push(Validators.required);
    }
  
    if (this.type === 'email') {
      validators.push(Validators.email);
    }
  
    if (this.type === 'password' && this.applyStrongPasswordValidator) {
      validators.push(strongPasswordValidator);
    }
  
    if (this.confirmPasswordControl) {
      validators.push(confirmPasswordValidator(this.confirmPasswordControl));
    }
  
    if (this.minLength && !isNaN(this.minLength)) {
      validators.push(Validators.minLength(this.minLength));
    }
  
    if (this.maxLength && !isNaN(this.maxLength)) {
      validators.push(Validators.maxLength(this.maxLength));
    }
  
    if (validators.length > 0) {
      this.internalControl.setValidators(validators);
      this.internalControl.updateValueAndValidity();
    }
  }

  private subscribeToValueChanges(): void {
    this.internalControl.valueChanges.subscribe(value => {
      this.onChange(value);
    });
  }
}