import { Observable } from "rxjs";
import { HttpPostClient } from "../../protocols/http/http-post-client";

export class RemoteAuthentication {
    constructor(
        private readonly url: string,
        private readonly httpPostClient: HttpPostClient
    ) {}

    auth(): Observable<any> {
        return this.httpPostClient.post({ url: this.url });
    }
}
