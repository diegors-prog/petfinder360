import { Observable } from "rxjs";
import { AccountModel } from "../models/account-model";

type AuthenticationParams = {
    email: string;
    password: string;
}

export interface Authentication {
    signIn(params: AuthenticationParams): Observable<AccountModel>
}