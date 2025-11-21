import { AuthenticationParams } from "@/modules/auth/domain/usecases/authentication";
import { faker } from "@faker-js/faker";
import { AccountModel } from "../models/account-model";

export const mockAuthentication = (): AuthenticationParams => ({
    email: faker.internet.email(),
    password: faker.internet.password(),
});

export const mockAuthenticationModel = (): AccountModel => ({
    data: {
        token: faker.internet.jwt()
    }
});