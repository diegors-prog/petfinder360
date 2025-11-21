import { environment } from "src/environments/environment";

export const makeApiUrl = (path: string): string => {
    return `${environment.apiUrl}${path}`;
};