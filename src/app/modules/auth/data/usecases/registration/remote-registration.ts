import { HttpPostClient } from "@/core/protocols/http";
import { HttpStatusCode } from "@/core/types";
import { EmailInUseError, UnexpectedError } from "@/modules/auth/domain/errors";
import { AccountModel } from "@/modules/auth/domain/models";
import { Registration, RegistrationParams } from "@/modules/auth/domain/usecases";
import { map, Observable } from "rxjs";

export class RemoteRegistration implements Registration {
    constructor(
      private readonly url: string,
      private readonly httpPostClient: HttpPostClient<RegistrationParams, AccountModel>
    ) {}
  
    register(params: RegistrationParams): Observable<AccountModel> {
      return this.httpPostClient.post({ url: this.url, body: params }).pipe(
        map(httpResponse => {
          switch (httpResponse.statusCode) {
            case HttpStatusCode.ok:
              if (httpResponse.body == null) {
                throw new UnexpectedError();
              }
              return httpResponse.body;
            case HttpStatusCode.forbidden:
              throw new EmailInUseError();
            default:
              throw new UnexpectedError();
          }
        })
      );
    }
  }
