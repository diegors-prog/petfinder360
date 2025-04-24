import { Observable, of } from "rxjs";
import { HttpPostClient, HttpPostParams, HttpResponse, HttpStatusCode } from "@/modules/auth/data/protocols/http";

export class HttpPostClientSpy<T, R> implements HttpPostClient<T, R> {
  url?: string;
  body?: T;
  response: HttpResponse<any> = {
    statusCode: HttpStatusCode.ok
  }

  post(params: HttpPostParams<T>): Observable<HttpResponse<R>> {
    this.url = params.url;
    this.body = params.body;
    return of(this.response);
  }
}