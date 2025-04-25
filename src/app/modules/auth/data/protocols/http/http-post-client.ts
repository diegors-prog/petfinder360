import { HttpResponse } from "@/core/types/http-response";
import { Observable } from "rxjs";

export type HttpPostParams<T> = {
    url: string
    body?: T
    headers?: any
}

export interface HttpPostClient<T, R = any> {
    post(params: HttpPostParams<T>): Observable<HttpResponse<R>>
}