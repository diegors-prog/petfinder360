export enum HttpStatusCode {
    unauthorized = 401,
    noContent = 204,
    ok = 200,
    badRequest = 400,
    serverError = 500,
    forbidden = 403,
    notFound = 404,
    created = 201,
    accepted = 202,
    notAcceptable = 406,
}

export type HttpResponse<T = any> = {
    statusCode: HttpStatusCode
    body?: T | null
    headers?: any
}