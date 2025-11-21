import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const strongPasswordValidator: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const value = control.value || '';
  const hasUpperCase = /[A-Z]/.test(value);
  const hasLowerCase = /[a-z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);
  const isValid = hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar;

  return isValid ? null : { strongPassword: true };
};

export const confirmPasswordValidator = (passwordControl: AbstractControl): ValidatorFn => {
  return (control: AbstractControl): ValidationErrors | null => {
    const password = passwordControl.value;
    const confirmPassword = control.value;

    return password === confirmPassword ? null : { confirmPasswordMismatch: true };
  };
};