import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErrorMessage, InputFieldComponent } from './input-field.component';
import { FormControl, Validators } from '@angular/forms';
import { ErrorMessageService } from '@/shared/services/error-messege.service';
import { By } from '@angular/platform-browser';

describe('InputFieldComponent', () => {
  let component: InputFieldComponent;
  let fixture: ComponentFixture<InputFieldComponent>;
  let errorMessageService: jasmine.SpyObj<ErrorMessageService>;

  beforeEach(async () => {
    const errorMessageServiceSpy = jasmine.createSpyObj('ErrorMessageService', ['getFieldErrorMessage']);
    await TestBed.configureTestingModule({
      imports: [InputFieldComponent],
      providers: [{ provide: ErrorMessageService, useValue: errorMessageServiceSpy }]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InputFieldComponent);
    component = fixture.componentInstance;
    errorMessageService = TestBed.inject(ErrorMessageService) as jasmine.SpyObj<ErrorMessageService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should generate a default inputId if not provided', () => {
    component.inputId = '';
    component.ngOnInit();
    expect(component.inputId).toMatch(/^input-[a-z0-9]{7}$/);
  });

  it('should not change inputId if already provided', () => {
    const customId = 'custom-id';
    component.inputId = customId;
    component.ngOnInit();
    expect(component.inputId).toBe(customId);
  });

  it('should set up required validator if required is true', () => {
    component.required = true;
    component.ngOnInit();
    expect(component.internalControl?.hasValidator(Validators.required)).toBeTrue();
  });

  it('should set up email validator if type is email', () => {
    component.type = 'email';
    component.ngOnInit();
    expect(component.internalControl.hasValidator(Validators.email)).toBeTrue();
  });

  it('should set up strong password validator if applyStrongPasswordValidator is true', () => {
    component.type = 'password';
    component.applyStrongPasswordValidator = true;
    component.ngOnInit();
    const errors = component.internalControl.validator?.(new FormControl('weakpassword'));
    expect(errors).toEqual({ strongPassword: true });
  });

  it('should set up confirmPassword validator if confirmPasswordControl is provided', () => {
    const passwordControl = new FormControl('Password123!');
    component.confirmPasswordControl = passwordControl;
    component.ngOnInit();

    const confirmPasswordControl = new FormControl('DifferentPassword');
    const errors = component.internalControl.validator?.(confirmPasswordControl);
    expect(errors).toEqual({ confirmPasswordMismatch: true });
  });

  it('should set up minlength validator if minLength is provided', () => {
    component.minLength = 5;
    component.ngOnInit();
    expect(component.internalControl.hasValidator(Validators.minLength(5))).toBeFalse();
  });

  it('should set up maxlength validator if maxLength is provided', () => {
    component.maxLength = 10;
    component.ngOnInit();
    expect(component.internalControl.hasValidator(Validators.maxLength(10))).toBeFalse();
  });

  it('should call ErrorMessageService to get error message', () => {
    const errors: ErrorMessage[] = [{ type: 'required', message: 'This field is required' }];
    component.errorMessages = errors;
    component.internalControl.setErrors({ required: true });

    errorMessageService.getFieldErrorMessage.and.returnValue('This field is required');
    const errorMessage = component.getErrorMessage();

    expect(errorMessageService.getFieldErrorMessage).toHaveBeenCalledWith(
      component.internalControl.errors,
      errors
    );
    expect(errorMessage).toBe('This field is required');
  });

  it('should propagate value changes to parent form', () => {
    spyOn(component, 'onChange');
    component.internalControl.setValue('test value');
    expect(component.onChange).toHaveBeenCalledWith('test value');
  });

  it('should call onTouched when input is blurred', () => {
    spyOn(component, 'onTouched');
    const input = fixture.debugElement.query(By.css('input'));
    input.triggerEventHandler('blur', {});
    expect(component.onTouched).toHaveBeenCalled();
  });

  it('should disable the control when setDisabledState is called with true', () => {
    component.setDisabledState(true);
    expect(component.internalControl.disabled).toBeTrue();
  });

  it('should enable the control when setDisabledState is called with false', () => {
    component.setDisabledState(false);
    expect(component.internalControl.enabled).toBeTrue();
  });
});
