import { makeApiUrl } from '@/core/factories/http/api-url-factory';
import { makeAngularHttpClient } from '@/core/factories/http/angular-http-client-factory';
import { Authentication } from '@/modules/auth/domain/usecases';
import { RemoteAuthentication } from '@/modules/auth/data/usecases/authentication/remote-authentication';

export const makeRemoteAuthentication = (): Authentication => {
  return new RemoteAuthentication(
    makeApiUrl('/user/customer/authenticate'),
    makeAngularHttpClient()
  );
};