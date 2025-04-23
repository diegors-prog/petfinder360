import { Observable } from "rxjs";

export interface HttpPostClient {
    post(url: string): Observable<any>
}