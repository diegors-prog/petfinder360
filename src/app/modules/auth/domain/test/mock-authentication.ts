import { AuthenticationParams } from "@/modules/auth/domain/usecases/authentication";
import { faker } from "@faker-js/faker";

export const mockAuthentication = (): AuthenticationParams => ({
    email: faker.internet.email(),
    password: faker.internet.password(),
});