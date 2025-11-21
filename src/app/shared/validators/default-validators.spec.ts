import { AbstractControl, FormControl } from '@angular/forms';
import { strongPasswordValidator, confirmPasswordValidator } from './default-validators';

describe('Validators', () => {
  describe('strongPasswordValidator', () => {
    it('should return null for a strong password', () => {
      const control = new FormControl('StrongPass1!');
      expect(strongPasswordValidator(control as AbstractControl)).toBeNull();
    });

    it('should return an error for a weak password', () => {
      const control = new FormControl('weakpass');
      expect(strongPasswordValidator(control as AbstractControl)).toEqual({ strongPassword: true });
    });

    it('should return an error for a password missing a number', () => {
      const control = new FormControl('WeakPass!');
      expect(strongPasswordValidator(control as AbstractControl)).toEqual({ strongPassword: true });
    });

    it('should return an error for a password missing an uppercase letter', () => {
      const control = new FormControl('weakpass1!');
      expect(strongPasswordValidator(control as AbstractControl)).toEqual({ strongPassword: true });
    });

    it('should return an error for a password missing a special character', () => {
      const control = new FormControl('WeakPass1');
      expect(strongPasswordValidator(control as AbstractControl)).toEqual({ strongPassword: true });
    });
  });

  describe('confirmPasswordValidator', () => {
    it('should return null if passwords match', () => {
      const passwordControl = new FormControl('Password123!');
      const confirmPasswordControl = new FormControl('Password123!');
      const validator = confirmPasswordValidator(passwordControl as AbstractControl);

      expect(validator(confirmPasswordControl as AbstractControl)).toBeNull();
    });

    it('should return an error if passwords do not match', () => {
      const passwordControl = new FormControl('Password123!');
      const confirmPasswordControl = new FormControl('DifferentPassword');
      const validator = confirmPasswordValidator(passwordControl as AbstractControl);

      expect(validator(confirmPasswordControl as AbstractControl)).toEqual({ confirmPasswordMismatch: true });
    });

    it('should handle empty password and confirmPassword fields', () => {
      const passwordControl = new FormControl('');
      const confirmPasswordControl = new FormControl('');
      const validator = confirmPasswordValidator(passwordControl as AbstractControl);

      expect(validator(confirmPasswordControl as AbstractControl)).toBeNull();
    });
  });
});