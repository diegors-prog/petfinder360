export interface LocalStorage {
    set<T = any>(key: string, value: T): void;
    get<T = any>(key: string): T | null;
    remove(key: string): void;
}