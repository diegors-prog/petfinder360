import { Observable, of } from "rxjs";
import { HttpPostClient, HttpPostParams } from "@/modules/auth/data/protocols/http/http-post-client";
import { HttpResponse, HttpStatusCode } from "@/modules/auth/data/protocols/http/http-response";

export class HttpPostClientSpy implements HttpPostClient {
  url?: string;
  body?: any;
  response: HttpResponse<any> = {
    statusCode: HttpStatusCode.noContent
  }

  post(params: HttpPostParams): Observable<HttpResponse<any>> {
    this.url = params.url;
    this.body = params.body;
    return of(this.response);
  }
}