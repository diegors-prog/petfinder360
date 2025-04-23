import { Component, OnInit, ViewChild, ViewEncapsulation } from '@angular/core';
import {
    FormsModule,
    NgForm,
    ReactiveFormsModule,
    UntypedFormBuilder,
    UntypedFormGroup,
    Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
    selector: 'auth-sign-in',
    templateUrl: './sign-in.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    imports: [
        RouterLink,
        FormsModule,
        ReactiveFormsModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatCheckboxModule,
        MatProgressSpinnerModule,
    ],
})
export class SignInComponent implements OnInit {
    //@ViewChild('signInNgForm') signInNgForm: NgForm;

    signInForm: UntypedFormGroup = new UntypedFormGroup({});
    showAlert: boolean = false;

    /**
     * Constructor
     */
    constructor(
        private _activatedRoute: ActivatedRoute,
        private _formBuilder: UntypedFormBuilder,
        private _router: Router
    ) {}

    // -----------------------------------------------------------------------------------------------------
    // @ Lifecycle hooks
    // -----------------------------------------------------------------------------------------------------

    /**
     * On init
     */
    ngOnInit(): void {
        // Create the form
        this.signInForm = this._formBuilder.group({
            email: [
                '',
                [Validators.required, Validators.email],
            ],
            password: ['', Validators.required],
            rememberMe: [''],
        });
    }

    // -----------------------------------------------------------------------------------------------------
    // @ Public methods
    // -----------------------------------------------------------------------------------------------------

    /**
     * Sign in
     */
    signIn(): void {
        // Return if the form is invalid
        if (this.signInForm.invalid) {
            return;
        }

        // Disable the form
        this.signInForm.disable();

        // Hide the alert
        this.showAlert = false;
        console.log(this.signInForm.value);
        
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
    }

    // async signInWithGoogle(): Promise<void> {
    //     let user = await this._authService.loginWithGoogle();
    //     console.log(user); 
    // }

    signInWithMicrosoft(): void {
      console.log('Microsoft login clicked');
      
        // this._authService.loginWithMicrosoft().subscribe(
        //     (response: any) => {
        //         console.log(response);
        //         const redirectURL =
        //             this._activatedRoute.snapshot.queryParamMap.get(
        //                 'redirectURL'
        //             ) || '/signed-in-redirect';

        //         // Navigate to the redirect url
        //         this._router.navigateByUrl(redirectURL);
        //     },
        //     (error: any) => {
        //         console.log(error);
        //     }
        // );
    }
    signInWithGoogle(): void {
      console.log('Google login clicked');
      
        // this._authService.loginWithGoogle().subscribe(
        //     (response: any) => {
        //         console.log(response);
        //         const redirectURL =
        //             this._activatedRoute.snapshot.queryParamMap.get(
        //                 'redirectURL'
        //             ) || '/signed-in-redirect';

        //         // Navigate to the redirect url
        //         this._router.navigateByUrl(redirectURL);
        //     },
        //     (error: any) => {
        //         console.log(error);
        //     }
        // );
    }
}
