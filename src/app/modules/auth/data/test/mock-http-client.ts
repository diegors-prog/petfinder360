import { Observable, of } from "rxjs";
import { HttpPostClient } from "../protocols/http/http-post-client";

export class HttpPostClientSpy implements HttpPostClient {
  url?: string;
  body?: any;

  post(url: string): Observable<any> {
    this.url = url;
    return of(null);
  }
}