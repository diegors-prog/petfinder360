import { map, Observable } from "rxjs";
import { HttpPostClient } from "@/modules/auth/data/protocols/http/http-post-client";
import { AuthenticationParams } from "@/modules/auth/domain/usecases/authentication";
import { HttpStatusCode } from "../../protocols/http/http-response";
import { InvalidCredentialsError } from "@/modules/auth/domain/errors/invalid-credentials-error";

export class RemoteAuthentication {
    constructor(
        private readonly url: string,
        private readonly httpPostClient: HttpPostClient
    ) {}

    auth(params: AuthenticationParams): Observable<any> {
        return this.httpPostClient.post({ url: this.url, body: params }).pipe(
            map(httpResponse => {
                switch (httpResponse.statusCode) {
                    case HttpStatusCode.unathorized:
                        throw new InvalidCredentialsError();
                    default:
                        return httpResponse.body;
                }
            })
        );
    }
}