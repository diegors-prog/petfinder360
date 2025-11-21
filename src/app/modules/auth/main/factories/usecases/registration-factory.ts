import { makeApiUrl } from "@/core/factories/http/api-url-factory";
import { RemoteRegistration } from "../../../data/usecases/registration/remote-registration";
import { Registration } from "../../../domain/usecases";
import { makeAngularHttpClient } from "@/core/factories/http/angular-http-client-factory";

export const makeRemoteRegistration = (): Registration => {
  return new RemoteRegistration(
    makeApiUrl('/user/account'),
    makeAngularHttpClient()
  );
};