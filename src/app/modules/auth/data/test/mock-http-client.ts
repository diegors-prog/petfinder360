import { Observable, of } from "rxjs";
import { HttpPostClient, HttpPostParams } from "@/modules/auth/data/protocols/http/http-post-client";

export class HttpPostClientSpy implements HttpPostClient {
  url?: string;
  body?: any;

  post(params: HttpPostParams): Observable<any> {
    this.url = params.url;
    this.body = params.body;
    return of(null);
  }
}