import { Observable, of } from "rxjs";
import { HttpPostClient, HttpPostParams } from "@/modules/auth/data/protocols/http";
import { HttpResponse, HttpStatusCode } from "@/core/types/http-response";

export class HttpPostClientSpy<T, R> implements HttpPostClient<T, R> {
  url?: string;
  body?: T;
  response: HttpResponse<R> = {
    statusCode: HttpStatusCode.ok
  }

  post(params: HttpPostParams<T>): Observable<HttpResponse<R>> {
    this.url = params.url;
    this.body = params.body;
    return of(this.response);
  }
}