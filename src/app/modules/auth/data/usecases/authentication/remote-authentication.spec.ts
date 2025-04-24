import { HttpPostClientSpy } from '@/modules/auth/data/test/mock-http-client';
import { RemoteAuthentication } from '@/modules/auth/data/usecases/authentication/remote-authentication';
import { faker } from '@faker-js/faker';
import { mockAuthentication, mockAuthenticationModel } from '@/modules/auth/domain/test/mock-authentication';
import { InvalidCredentialsError } from '@/modules/auth/domain/errors/invalid-credentials-error';
import { HttpStatusCode } from '@/modules/auth/data/protocols/http/http-response';
import { UnexpectedError } from '@/modules/auth/domain/errors/unexpected-error';
import { AuthenticationParams } from '@/modules/auth/domain/usecases/authentication';
import { AccountModel } from '@/modules/auth/domain/models/account-model';

type SutType = {
  sut: RemoteAuthentication
  httpPostClientSpy: HttpPostClientSpy<AuthenticationParams, AccountModel>
}

const makeSut = (url: string = faker.internet.url()): SutType => {
  const httpPostClientSpy = new HttpPostClientSpy<AuthenticationParams, AccountModel>();
  const sut = new RemoteAuthentication(url, httpPostClientSpy);
  return {
    sut,
    httpPostClientSpy
  }
}

describe('RemoteAuthentication', () => {
  it('Should call HttpPostClient with correct URL', () => {
    const url = faker.internet.url();
    const { sut, httpPostClientSpy } = makeSut(url);
    sut.auth(mockAuthentication()); // chama o método que deve usar o HttpPostClient
    expect(httpPostClientSpy.url).toBe(url); // verifica se a URL usada foi a correta
  });

  it('Should call HttpPostClient with correct body', () => {
    const { sut, httpPostClientSpy } = makeSut();
    const authenticationParams = mockAuthentication();
    sut.auth(authenticationParams);
    expect(httpPostClientSpy.body).toEqual(authenticationParams);
  });

  it('Should throw InvalidCredentialsError if HttpPostClient returns 401', () => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.unathorized
    }
    const response = sut.auth(mockAuthentication());
    response.subscribe({
      error: (error) => {
      expect(error).toEqual(new InvalidCredentialsError());
      }
    });
  });

  it('Should throw UnexpectedError if HttpPostClient returns 400', () => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.badRequest
    }
    const response = sut.auth(mockAuthentication());
    response.subscribe({
      error: (error) => {
      expect(error).toEqual(new UnexpectedError());
      }
    });
  });

  it('Should throw UnexpectedError if HttpPostClient returns 500', () => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.serverError
    }
    const response = sut.auth(mockAuthentication());
    response.subscribe({
      error: (error) => {
      expect(error).toEqual(new UnexpectedError());
      }
    });
  });

  it('Should throw UnexpectedError if HttpPostClient returns 500', () => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.notFound
    }
    const response = sut.auth(mockAuthentication());
    response.subscribe({
      error: (error) => {
      expect(error).toEqual(new UnexpectedError());
      }
    });
  });

  it('Should return an AccountModel if HttpPostClient returns 200', () => {
    const { sut, httpPostClientSpy } = makeSut();
    const httpResult = mockAuthenticationModel();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.ok,
      body: httpResult
    }
    const response = sut.auth(mockAuthentication());
    response.subscribe({
      next: (account) => {
        expect(account).toEqual(httpResult);
      }
    });
  });
});
