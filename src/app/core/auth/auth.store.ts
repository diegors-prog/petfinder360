import { Injectable } from "@angular/core";
import { BehaviorSubject } from "rxjs";
import { User } from "../types";

@Injectable({ providedIn: 'root' })
export class AuthStore {
  private _user = new BehaviorSubject<User | null>(null);
  private _authenticated = new BehaviorSubject<boolean>(false);

  readonly user$ = this._user.asObservable();
  readonly isAuthenticated$ = this._authenticated.asObservable();

  setUser(user: User) {
    this._user.next(user);
    this._authenticated.next(true);
  }

  clear() {
    this._user.next(null);
    this._authenticated.next(false);
  }
}
