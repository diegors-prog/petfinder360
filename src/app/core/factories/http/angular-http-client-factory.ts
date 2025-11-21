import { AngularHttpClientAdapter } from '@/core/infra/http/angular-http-client.adapter';
import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';

export const makeAngularHttpClient = (): AngularHttpClientAdapter => {
  const httpClient = inject(HttpClient);
  return new AngularHttpClientAdapter(httpClient);
};