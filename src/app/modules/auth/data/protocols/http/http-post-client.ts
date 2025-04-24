import { HttpResponse } from "@/modules/auth/data/protocols/http/http-response";
import { Observable } from "rxjs";

export type HttpPostParams = {
    url: string
    body?: any
    headers?: any
}

export interface HttpPostClient {
    post(params: HttpPostParams): Observable<HttpResponse<any>>
}