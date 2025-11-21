import { InvalidCredentialsError, UnexpectedError } from '@/modules/auth/domain/errors';
import { AuthenticationParams } from '@/modules/auth/domain/usecases';
import { makeRemoteAuthentication } from '@/modules/auth/main/factories/usecases/authentication-factory';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
import { SignInTemplateComponent } from '../../templates/sign-in-template/sign-in-template.component';
import { AUTHENTICATION } from '@/modules/auth/main/di/tokens';
import { LocalStorageAdapter } from '@/core/infra/storage/local-storage-adapter.service';

@Component({
    selector: 'auth-sign-in',
    templateUrl: './sign-in.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [
      CommonModule, SignInTemplateComponent
    ],
    providers: [
      {
        provide: AUTHENTICATION,
        useFactory: makeRemoteAuthentication
      }
    ]
})
export class SignInComponent implements OnInit, OnDestroy {
  //@ViewChild('signInNgForm') signInNgForm: NgForm;
  private authentication = inject(AUTHENTICATION);
  private localStorageAdapter = inject(LocalStorageAdapter);
  private destroy$ = new Subject<void>();
  showAlert: boolean = false;

  isLoading = false;
  error: string = '';

  authenticationParamsCached?: AuthenticationParams;

  /**
   * Constructor
   */
  constructor(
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
    const authenticationParams = this.localStorageAdapter.get('authenticationParams');
    if (authenticationParams) {
      this.authenticationParamsCached = authenticationParams as AuthenticationParams;
    }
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

  signIn(params: AuthenticationParams): void {
    this.isLoading = true;
    this.error = '';

    this.authentication.auth(params)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (account) => {
          this.isLoading = false;
          this._changeDetectorRef.detectChanges();
          this.localStorageAdapter.set('accessToken', account.data.token);
          this._router.navigate(['/home']);
        },
        error: (error) => {
          if (error instanceof UnexpectedError) {
            this.error = error.message
          }
          
          this.isLoading = false;
          this._changeDetectorRef.detectChanges();
          if (error instanceof InvalidCredentialsError) {
            this.error = error.message;
          } else {
            this.error = 'Ocorreu um erro. Tente novamente mais tarde.';
          }
        }
    });
  }
  
  onRememberMe(remember: { isRemembered: boolean, formValue: AuthenticationParams }): void {
    if (remember.isRemembered && (remember.formValue.email && remember.formValue.password)) {
      this.localStorageAdapter.set('authenticationParams', remember.formValue);
    } else {
      this.localStorageAdapter.remove('authenticationParams');
    }
  }
  /**
   * Sign in
   */
  //signIn(): void {
      // Return if the form is invalid
      // if (this.signInForm.invalid) {
      //     return;
      // }

      // Disable the form
      // this.signInForm.disable();

      // Hide the alert
      // this.showAlert = false;
      // console.log(this.signInForm.value);
      
      // Sign in
      // this._authService.loginWithFirebase(this.signInForm.value).subscribe(
      //     () => {
      //         // Set the redirect url.
      //         // The '/signed-in-redirect' is a dummy url to catch the request and redirect the user
      //         // to the correct page after a successful sign in. This way, that url can be set via
      //         // routing file and we don't have to touch here.
      //         const redirectURL =
      //             this._activatedRoute.snapshot.queryParamMap.get(
      //                 'redirectURL'
      //             ) || '/signed-in-redirect';

      //         // Navigate to the redirect url
      //         this._router.navigateByUrl(redirectURL);
      //     },
      //     (response) => {
      //         // Re-enable the form
      //         this.signInForm.enable();

      //         // Reset the form
      //         this.signInNgForm.resetForm();

      //         // Set the alert
      //         this.alert = {
      //             type: 'error',
      //             message: 'Wrong email or password',
      //         };

      //         // Show the alert
      //         this.showAlert = true;
      //     }
      // );
  //}
}
