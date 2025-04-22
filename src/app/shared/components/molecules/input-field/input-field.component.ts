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
    MatFormFieldModule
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
  @Input() maxLength?: number;
  @Input() minLength?: number;
  @Input() errorMessages: ErrorMessage[] = [];
  
  // Internal control
  internalControl = new FormControl('');
  
  // Implementação do ControlValueAccessor
  onChange: any = () => {};
  onTouched: any = () => {};
  
  ngOnInit(): void {
    // Generate a default inputId if not provided
    if (!this.inputId) {
      this.inputId = `input-${Math.random().toString(36).substring(2, 9)}`;
    }
    
    // Add validators based on input properties
    const validators = [];
    
    if (this.required) {
      validators.push(Validators.required);
    }
    
    if (this.type === 'email') {
      validators.push(Validators.email);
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
    
    // Subscribe to valueChanges to propagate changes back to parent form
    this.internalControl.valueChanges.subscribe(value => {
      this.onChange(value);
    });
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
    if (!this.internalControl || !this.internalControl.errors) return '';
    
    // Default error messages if not provided
    const defaultErrorMessages: ErrorMessage[] = [
      { type: 'required', message: 'This field is required' },
      { type: 'email', message: 'Please enter a valid email address' },
      { type: 'minlength', message: `Minimum length: ${this.minLength}` },
      { type: 'maxlength', message: `Maximum length: ${this.maxLength}` },
      { type: 'pattern', message: 'The value does not match the required pattern' },
    ];
    
    // Combine default and custom error messages, with custom taking precedence
    const allErrorMessages = [...defaultErrorMessages];
    
    this.errorMessages.forEach(customError => {
      const index = allErrorMessages.findIndex(err => err.type === customError.type);
      if (index >= 0) {
        allErrorMessages[index] = customError;
      } else {
        allErrorMessages.push(customError);
      }
    });
    
    // Find the first error that matches
    for (const errorKey of Object.keys(this.internalControl.errors)) {
      const errorMsg = allErrorMessages.find(err => err.type === errorKey);
      if (errorMsg) {
        return errorMsg.message;
      }
    }
    
    // If no specific error message is found, return a generic one
    return 'This field has an error';
  }
}