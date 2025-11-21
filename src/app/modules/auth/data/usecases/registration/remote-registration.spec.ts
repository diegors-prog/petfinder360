import { RegistrationParams } from "@/modules/auth/domain/usecases";
import { HttpPostClientSpy } from "../../test";
import { RemoteRegistration } from "./remote-registration";
import { AccountModel } from "@/modules/auth/domain/models";
import { mockRegistration } from "@/modules/auth/domain/test";
import { HttpStatusCode } from "@/core/types";
import { EmailInUseError, UnexpectedError } from "@/modules/auth/domain/errors";
import { faker } from "@faker-js/faker";

type SutTypes = {
  sut: RemoteRegistration;
  httpPostClientSpy: HttpPostClientSpy<RegistrationParams, AccountModel>;
};

const makeSut = (url = faker.internet.url()): SutTypes => {
  const httpPostClientSpy = new HttpPostClientSpy<RegistrationParams, AccountModel>();
  const sut = new RemoteRegistration(url, httpPostClientSpy);
  return {
    sut,
    httpPostClientSpy
  };
};

// Mock para o teste
// function mockRegistrationParams(): RegistrationParams {
//   return {
//     name: 'any_name',
//     email: 'any_email@example.com',
//     password: 'any_password',
//     passwordConfirmation: 'any_password'
//   };
// }

describe('RemoteRegistration', () => {
  it('Deve chamar HttpPostClient com a URL correta', () => {
    const url = 'other_url';
    const { sut, httpPostClientSpy } = makeSut(url);
    sut.register(mockRegistration());
    expect(httpPostClientSpy.url).toBe(url);
  });

  it('Deve chamar HttpPostClient com o body correto', () => {
    const { sut, httpPostClientSpy } = makeSut();
    const registrationParams = mockRegistration();
    sut.register(registrationParams);
    expect(httpPostClientSpy.body).toEqual(registrationParams);
  });

  // it('Deve retornar uma conta se HttpPostClient retornar 200', (done) => {
  //   const { sut, httpPostClientSpy } = makeSut();
  //   const httpResult = mockAccountModel();
  //   httpPostClientSpy.response = {
  //     statusCode: HttpStatusCode.ok,
  //     body: httpResult
  //   };
  //   sut.register(mockRegistration()).subscribe(account => {
  //     expect(account).toEqual(httpResult);
  //     done();
  //   });
  // });

  it('Deve retornar EmailInUseError se HttpPostClient retornar 403', (done) => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.forbidden
    };
    sut.register(mockRegistration()).subscribe({
      error: error => {
        expect(error).toBeInstanceOf(EmailInUseError);
        done();
      }
    });
  });

  it('Deve retornar UnexpectedError se HttpPostClient retornar 400', (done) => {
    const { sut, httpPostClientSpy } = makeSut();
    httpPostClientSpy.response = {
      statusCode: HttpStatusCode.badRequest
    };
    sut.register(mockRegistration()).subscribe({
      error: error => {
        expect(error).toBeInstanceOf(UnexpectedError);
        done();
      }
    });
  });
});
