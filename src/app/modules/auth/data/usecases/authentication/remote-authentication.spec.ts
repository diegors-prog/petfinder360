import { HttpPostClientSpy } from './../../test/mock-http-client';
import { RemoteAuthentication } from '../authentication/remote-authentication';
import { faker } from '@faker-js/faker';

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
    sut.auth(); // chama o método que deve usar o HttpPostClient
    expect(httpPostClientSpy.url).toBe(url); // verifica se a URL usada foi a correta
  });
});
