import { InvalidCredentialsError, UnexpectedError } from '@/modules/auth/domain/errors';
import { Registration, RegistrationParams } from '@/modules/auth/domain/usecases';
import { makeRemoteRegistration } from '@/modules/auth/main/factories/usecases/registration-factory';
import { ChangeDetectorRef, Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

import { CommonModule } from '@angular/common';
import { SignUpTemplateComponent } from '../../templates/sign-up-template/sign-up-template.component';

@Component({
  selector: 'auth-sign-up',
  imports: [CommonModule, SignUpTemplateComponent],
  encapsulation: ViewEncapsulation.None,
  standalone: true,
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent implements OnInit, OnDestroy {
  //@ViewChild('signInNgForm') signInNgForm: NgForm;
  private registration: Registration = makeRemoteRegistration();
  private destroy$ = new Subject<void>();
  showAlert: boolean = false;

  isLoading = false;
  error: string = '';

  

  /**
   * Constructor
   */
  constructor(
      private _activatedRoute: ActivatedRoute,
      private _router: Router,
      private _changeDetectorRef: ChangeDetectorRef
  ) {}

  // -----------------------------------------------------------------------------------------------------
  // @ Lifecycle hooks
  // -----------------------------------------------------------------------------------------------------

  /**
   * On init
   */
  ngOnInit(): void {
  }

  /**
   * On destroy
   */
  ngOnDestroy(): void {
      this.destroy$.next();
      this.destroy$.complete();
  }

  // -----------------------------------------------------------------------------------------------------
  // @ Public methods
  // -----------------------------------------------------------------------------------------------------

  signUp(params: RegistrationParams): void {
      console.log('passou');
    
      this.isLoading = true;
      this.error = '';
  
      this.registration.register(params)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: (account) => {
            console.log('Account:', account);
            
            this.isLoading = false;
            this._changeDetectorRef.detectChanges();
            // Store account info (maybe in a service or localStorage)
            localStorage.setItem('accessToken', account.data.token);
          //   localStorage.setItem('user', JSON.stringify(account.user));
            this._router.navigate(['/home']);
          },
          error: (error) => {
            console.log(error);
            if (error instanceof UnexpectedError) {
              this.error = error.message;
              console.log(error.message);
              
            }
            
            this.isLoading = false;
            this._changeDetectorRef.detectChanges();
            console.log(error);
            if (error instanceof InvalidCredentialsError) {
              this.error = error.message;
            } else {
              this.error = 'Ocorreu um erro. Tente novamente mais tarde.';
            }
          }
      });
  }
}

