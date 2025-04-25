import { map, Observable } from "rxjs";
import { HttpStatusCode } from "@/core/types/http-response";
import { HttpPostClient } from "@/modules/auth/data/protocols/http";
import { Authentication, AuthenticationParams } from "@/modules/auth/domain/usecases";
import { InvalidCredentialsError, UnexpectedError } from "@/modules/auth/domain/errors";
import { AccountModel } from "@/modules/auth/domain/models";

export class RemoteAuthentication implements Authentication {
    constructor(
        private readonly url: string,
        private readonly httpPostClient: HttpPostClient<AuthenticationParams, AccountModel>
    ) {}

    auth(params: AuthenticationParams): Observable<AccountModel> {
        return this.httpPostClient.post({ url: this.url, body: params }).pipe(
            map(httpResponse => {
                switch (httpResponse.statusCode) {
                    case HttpStatusCode.unauthorized:
                        throw new InvalidCredentialsError();
                    case HttpStatusCode.badRequest:
                        throw new UnexpectedError();
                    case HttpStatusCode.ok:
                        if (!httpResponse.body) {
                            throw new UnexpectedError();
                        }
                        return httpResponse.body;

                    default:
                        throw new UnexpectedError();
                }
            })
        );
    }
}