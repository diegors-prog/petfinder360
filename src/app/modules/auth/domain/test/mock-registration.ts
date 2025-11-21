import { faker } from "@faker-js/faker";
import { AccountModel } from "../models";
import { RegistrationParams } from "../usecases";

export const mockRegistration = (): RegistrationParams => ({
    name: faker.internet.displayName(),
    email: faker.internet.email(),
    password: faker.internet.password(),
});

export const mockRegistrationModel = (): AccountModel => ({
    data: {
        token: faker.internet.jwt()
    }
});