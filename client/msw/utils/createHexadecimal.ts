import { faker } from "@faker-js/faker";

faker.seed(42);
export const hexadecimalStr = () => faker.string.hexadecimal({ length: 24 });
