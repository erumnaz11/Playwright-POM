

import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { loginData } from '../data/loginData';
import { readFileSync } from 'fs';//read json file

const loginDataJSON = JSON.parse(
    readFileSync('data/loginData1.json', 'utf-8')
);
test.describe('Login Functionality', () => {
    for (const data of loginDataJSON) {//iterating through json data input file
        test(`Verify login ${data.testName}`, async ({ page }) => {

            const homePage = new HomePage(page);
            const loginPage = new LoginPage(page);

            await homePage.navigateToHomePage();

            await homePage.clickLogin();

            //await loginPage.login(loginData.validUser.email, loginData.validUser.password);
            await loginPage.login(data.email, data.password);

            //await expect(loginPage.btnLogout).toBeVisible();

            await loginPage.logOut();
        })
    }
    // test('Verify Invalid Login', async ({ page }) => {

    //     const loginPage = new LoginPage(page);

    //     //await loginPage.navigateToLoginPage();

    //     await loginPage.login(loginData.invalidUser.email, loginData.invalidUser.password);


    // })






})

