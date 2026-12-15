//import { test, expect } from '@playwright/test'
import { HomePage } from '../Pages/HomePage';
import { RegisterPage } from '../Pages/RegisterPage';
import { userData } from '../data/userData';
import { TestDataGenerator } from '../utils/TestDataGenerator';
import { test, expect } from '../fixtures/testFixture'

test('Verify Register Page', async ({ homePage, registerPage }) => {
    // const homePage = new HomePage(page);
    // const registerPage = new RegisterPage(page);
    const email = TestDataGenerator.generateEmail();
    await homePage.navigateToHomePage();
    await homePage.clickRegister();
    await registerPage.selectGender(userData.gender);
    await registerPage.enterFirstName(userData.FirstName);
    await registerPage.enterLastName(userData.LastName);
    await registerPage.enterEmail(email);
    await registerPage.enterPassword(userData.Password);
    await registerPage.enterConfirmPassword(userData.ConfirmPassword);
    await registerPage.clickRegister();
    await expect(registerPage.btnregisterSuccess).toBeVisible();

});