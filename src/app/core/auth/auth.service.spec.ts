import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { AuthService } from './auth.service';
import { fa, faker } from '@faker-js/faker';

describe('AuthService', () => {
  let service: AuthService;
  let httpClient: HttpClient;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    
    service = TestBed.inject(AuthService);
    httpClient = TestBed.inject(HttpClient);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Verify there are no outstanding requests
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should call AuthService with correct URL for forgotPassword', () => {
    const email = faker.internet.email();
    service.forgotPassword(email).subscribe();

    const req = httpTestingController.expectOne('api/auth/forgot-password');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBe(email);
    req.flush({});
  });

  it('should call AuthService with correct URL for resetPassword', () => {
    const password = faker.internet.password();
    service.resetPassword(password).subscribe();

    const req = httpTestingController.expectOne('api/auth/reset-password');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBe(password);
    req.flush({});
  });

  it('should call AuthService with correct URL for signIn', () => {
    const credentials = { email: faker.internet.email(), password: faker.internet.password() };
    service.signIn(credentials).subscribe();

    const req = httpTestingController.expectOne('api/auth/sign-in');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);
    req.flush({ accessToken: faker.internet.jwt(), user: {} });
  });

  it('should call AuthService with correct URL for signInUsingToken', () => {
    const fakeToken = faker.internet.jwt();
    service.accessToken = fakeToken;

    service.signInUsingToken().subscribe();

    const req = httpTestingController.expectOne('api/auth/sign-in-with-token');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ accessToken: fakeToken });
    req.flush({ accessToken: faker.internet.jwt(), user: {} });
  });

  it('should call AuthService with correct URL for signUp', () => {
    const user = {
      name: faker.internet.displayName(),
      email: faker.internet.email(),
      password: faker.internet.password(),
      company: faker.company.name(),
    };
    service.signUp(user).subscribe();

    const req = httpTestingController.expectOne('api/auth/sign-up');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(user);
    req.flush({});
  });

  it('should call AuthService with correct URL for unlockSession', () => {
    const credentials = { email: faker.internet.email(), password: faker.internet.password() };
    service.unlockSession(credentials).subscribe();

    const req = httpTestingController.expectOne('api/auth/unlock-session');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(credentials);
    req.flush({});
  });
});