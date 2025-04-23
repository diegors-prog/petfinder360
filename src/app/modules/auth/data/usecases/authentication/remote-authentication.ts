import { Observable } from "rxjs";
import { HttpPostClient } from "@/modules/auth/data/protocols/http/http-post-client";
import { AuthenticationParams } from "@/modules/auth/domain/usecases/authentication";

export class RemoteAuthentication {
    constructor(
        private readonly url: string,
        private readonly httpPostClient: HttpPostClient
    ) {}

    auth(params: AuthenticationParams): Observable<any> {
        return this.httpPostClient.post({ url: this.url, body: params });
    }
}