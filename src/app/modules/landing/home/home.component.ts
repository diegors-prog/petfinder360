import { Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { ButtonComponent } from '../../../shared/components/atoms/button/button.component';
import { PetButtonComponent } from '../../../shared/components/atoms/pet-button/pet-button.component';
import { FormControl, FormGroup, ReactiveFormsModule, UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { PetFormFieldComponent } from '../../../shared/components/molecules/pet-form-field/pet-form-field.component';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { InputFieldComponent } from '../../../shared/components/molecules/input-field/input-field.component';

@Component({
  selector: 'landing-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  imports: [MatButtonModule, RouterLink, MatIconModule, ButtonComponent, MatProgressSpinnerModule, PetButtonComponent, ReactiveFormsModule, PetFormFieldComponent, MatFormFieldModule,
    MatInputModule, InputFieldComponent],
})
export class LandingHomeComponent implements OnInit {
  formGroup: FormGroup = new FormGroup({});
  signInForm: UntypedFormGroup = new UntypedFormGroup({});
  @Input() fields: Array<{
    name: string;
    label: string;
    type?: string;
    required?: boolean;
    placeholder?: string;
    helpText?: string;
  }> = [{name: 'Email', label: 'E-mail', type: 'text', required: true, placeholder: '', helpText: 'E-mail is required.'},
  {name: 'Password', label: 'Senha', type: 'password', required: true, placeholder: '', helpText: 'Password is required.'}
  ];
  @Input() submitLabel = 'Enviar';
  @Input() cancelLabel = 'Cancelar';
  @Input() showCancel = true;
  @Input() loading = false;
  
  @Output() formSubmit = new EventEmitter<any>();
  @Output() formCancel = new EventEmitter<void>();

  constructor(private _formBuilder: UntypedFormBuilder,) {}

  ngOnInit(): void {
    this.initForm();
    console.log('Fields:', this.fields);
    console.log('Form group controls:', Object.keys(this.formGroup.controls));

    this.signInForm = this._formBuilder.group({
      teste: [
          '',
          [Validators.required],
      ],
      name: ['', [Validators.required]],
    });
  }
  
  onSubmit(): void {
    if (this.formGroup.valid) {
      this.formSubmit.emit(this.formGroup.value);
    } else {
      this.markFormGroupTouched(this.formGroup);
    }
  }

  onSubmit2(): void {
    if (this.signInForm.valid) {
      console.log('Form submitted:', this.signInForm.value);
    } else {
      this.markFormGroupTouched(this.signInForm);
    }
  }
  
  
  onCancel(): void {
    this.formCancel.emit();
  }

  /**
     * Track by function for ngFor loops
     *
     * @param index
     * @param item
     */
  trackByFn(index: number, item: any): any {
    return item.id || index;
  }

  // Add this method to your component class
  getFormControl(name: string): FormControl {
    const control = this.formGroup.get(name);
    if (!control) {
      // Create the control if it doesn't exist
      this.formGroup.addControl(name, new FormControl(''));
      return this.formGroup.get(name) as FormControl;
    }
    return control as FormControl;
  }

  initForm(): void {
    if (this.fields && this.fields.length > 0) {
      // Clear any previous controls
      this.formGroup = new FormGroup({});
      
      this.fields.forEach(field => {
        // Create a control for each field
        this.formGroup.addControl(
          field.name, 
          new FormControl('', field.required ? Validators.required : null)
        );
        
        // Log to debug
        console.log(`Created form control: ${field.name}`);
      });
    }
  }
  
  // Helper method to mark all controls as touched
  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as FormGroup).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }
}
