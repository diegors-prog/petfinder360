import { HttpPostClientSpy } from '@/modules/auth/data/test/mock-http-client';
import { RemoteAuthentication } from '@/modules/auth/data/usecases/authentication/remote-authentication';
import { faker } from '@faker-js/faker';
import { mockAuthentication } from '@/modules/auth/domain/test/mock-authentication';

type SutType = {
  sut: RemoteAuthentication
  httpPostClientSpy: HttpPostClientSpy
}

const makeSut = (url: string = faker.internet.url()): SutType => {
  const httpPostClientSpy = new HttpPostClientSpy();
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
});
