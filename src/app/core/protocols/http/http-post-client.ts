import { HttpPostParams } from "@/core/types";
import { HttpResponse } from "@/core/types/http-response.types";
import { Observable } from "rxjs";

export interface HttpPostClient<T, R = any> {
    post(params: HttpPostParams<T>): Observable<HttpResponse<R>>
}