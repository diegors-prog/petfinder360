import { TestBed } from '@angular/core/testing';

import { AngularHttpClientService } from './angular-http-client.service';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('AngularHttpClientService', () => {
  let service: AngularHttpClientService;
  let httpClient: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AngularHttpClientService);
    httpClient = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Verifica se não ficou requisição pendente
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should perform a successful POST request', (done) => {
    const mockRequestBody = { email: 'test@example.com', password: 'password' };
    const mockResponseBody = { accessToken: 'abc123', user: { id: 1, name: 'Test User' } };

    service.post({ url: '/api/auth/sign-in', body: mockRequestBody }).subscribe(response => {
      expect(response.statusCode).toBe(200);
      expect(response.body).toEqual(mockResponseBody);
      done();
    });

    const req = httpMock.expectOne('/api/auth/sign-in');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponseBody, { status: 200, statusText: 'OK' });
  });

  it('should handle an error response correctly', (done) => {
    const mockRequestBody = { email: 'test@example.com', password: 'wrong-password' };
    const mockErrorBody = { message: 'Invalid credentials' };

    service.post({ url: '/api/auth/sign-in', body: mockRequestBody }).subscribe(response => {
      expect(response.statusCode).toBe(400);
      expect(response.body).toEqual(mockErrorBody);
      done();
    });

    const req = httpMock.expectOne('/api/auth/sign-in');
    expect(req.request.method).toBe('POST');
    req.flush(mockErrorBody, { status: 400, statusText: 'Bad Request' });
  });
});
