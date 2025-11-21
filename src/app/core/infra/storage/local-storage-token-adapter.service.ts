import { TokenStorage } from "@/core/protocols/storage/token-storage";
import { Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class LocalStorageTokenAdapter implements TokenStorage {
    getToken(): string | null {
        return localStorage.getItem('accessToken');
    }

    setToken(token: string): void {
        localStorage.setItem('accessToken', token);
    }

    clear(): void {
        localStorage.removeItem('accessToken');
    }
}
