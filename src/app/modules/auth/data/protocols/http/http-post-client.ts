import { HttpResponse } from ".";
import { Observable } from "rxjs";

export type HttpPostParams<T> = {
    url: string
    body?: any
    headers?: T
}

export interface HttpPostClient<T, R = any> {
    post(params: HttpPostParams<T>): Observable<HttpResponse<R>>
}