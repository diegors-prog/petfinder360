import { HttpResponse } from "@/modules/auth/data/protocols/http/http-response";
import { Observable } from "rxjs";

export type HttpPostParams<T> = {
    url: string
    body?: any
    headers?: T
}

export interface HttpPostClient<T, R = any> {
    post(params: HttpPostParams<T>): Observable<HttpResponse<R>>
}