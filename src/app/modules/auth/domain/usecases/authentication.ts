import { Observable } from "rxjs";
import { AccountModel } from "@/modules/auth/domain/models/account-model";

export type AuthenticationParams = {
    email: string;
    password: string;
}

export interface Authentication {
    auth(params: AuthenticationParams): Observable<AccountModel>
}