import { Observable } from "rxjs";
import { AccountModel } from "../models";

export type RegistrationParams = {
    name: string;
    email: string;
    password: string;
  }
  
  export interface Registration {
    register(params: RegistrationParams): Observable<AccountModel>;
  }