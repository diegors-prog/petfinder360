import { Injectable } from '@angular/core';
import { ValidationErrors } from '@angular/forms';
import { ErrorMessage } from '../components/molecules/input-field/input-field.component';

@Injectable({ providedIn: 'root' })
export class ErrorMessageService {
  constructor() {}

  getFieldErrorMessage(errors: ValidationErrors | null, customMessages: ErrorMessage[]): string {
    if (!errors) return '';

    const defaultMessages: ErrorMessage[] = [
      { type: 'required', message: 'This field is required' },
      { type: 'email', message: 'Please enter a valid email address' },
      { type: 'minlength', message: 'Minimum length not met' },
      { type: 'maxlength', message: 'Maximum length exceeded' },
      { type: 'pattern', message: 'Invalid pattern' },
      { type: 'confirmPasswordMismatch', message: 'Passwords do not match' },
      { type: 'strongPassword', message: 'Password must include uppercase, lowercase, number, and special character' }
    ];

    const allMessages = [...customMessages, ...defaultMessages];

    for (const errorKey of Object.keys(errors)) {
      const message = allMessages.find(msg => msg.type === errorKey);
      if (message) return message.message;
    }

    return 'This field has an error';
  }
}
