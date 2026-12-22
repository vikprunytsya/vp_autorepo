import { faker } from '@faker-js/faker';

export interface UserData {
  name: string;
  email: string;
  password: string;
  day: string;
  month: string;
  year: string;
  firstName: string;
  lastName: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobile: string;
}

export function createUser(): UserData {
  const unique = Date.now().toString(36);
  const birth = faker.date.birthdate({ min: 18, max: 70, mode: 'age' });
  return {
    name: `QA ${faker.person.firstName()} ${unique}`,
    email: `qa.${unique}@example.com`,
    password: faker.internet.password({ length: 12 }),
    day: String(birth.getDate()),
    month: String(birth.getMonth() + 1),
    year: String(birth.getFullYear()),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    country: 'United States',
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode('#####'),
    mobile: faker.phone.number({ style: 'international' }),
  };
}
