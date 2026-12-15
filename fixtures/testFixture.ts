//fixture - centralised file to create the object
//a fixture is a reusable setup and teardown environment that gives each test the exact 
// objects, state, 
// or configuration it needs—already initialized and automatically cleaned up afterward.
//{ page } is a built-in fixture.
import { test as den, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { LoginPage } from '../Pages/LoginPage';

type MyFixture = {
    homePage: HomePage;
    loginPage: LoginPage;
    registerPage: RegisterPage;
}

export const test = den.extend<MyFixture>({
    homePage: async ({ page }, use) => {
        return use(new HomePage(page));
    },
    loginPage: async ({ page }, use) => {
        return use(new LoginPage(page));
    },
    registerPage: async ({ page }, use) => {
        return use(new RegisterPage(page));
    },
});

export { expect } from '@playwright/test';





//update the tests with MyFixtures