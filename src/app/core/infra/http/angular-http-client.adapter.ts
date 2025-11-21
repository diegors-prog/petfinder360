import { HttpPostClient } from "@/core/protocols/http/http-post-client";
import { HttpPostParams, HttpResponse } from "@/core/types";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { catchError, map, Observable, of } from "rxjs";

@Injectable({ providedIn: 'root' })
export class AngularHttpClientAdapter implements HttpPostClient<any, any> {
  constructor(private httpClient: HttpClient) {}

  post(params: HttpPostParams<any>): Observable<HttpResponse<any>> {
    let headers = new HttpHeaders();
    
    if (params.headers) {
      Object.entries(params.headers).forEach(([key, value]) => {
        headers = headers.append(key, String(value));
      });
    }

    return this.httpClient.post<any>(
      params.url,
      params.body,
      { headers, observe: 'response' }
    ).pipe(
      map(response => ({
        statusCode: response.status,
        body: response.body,
        headers: response.headers
      })),
      catchError(error => {
        console.error('HTTP Error:', error);
        return of({
          statusCode: error.status,
          body: error.error,
          headers: error.headers
        });
      })
    );
  }
}