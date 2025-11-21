export interface TokenStorage {
    getToken(): string | null;
    setToken(token: string): void;
    clear(): void;
}