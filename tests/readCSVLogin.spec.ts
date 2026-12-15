

import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';
import { LoginPage } from '../Pages/LoginPage';
import { loginData } from '../data/loginData';
import { parse } from 'csv-parse/sync';
import { readFileSync } from 'node:fs';//read json file

const csvData = readFileSync('data/testData.csv', 'utf-8')

interface LoginData {
    testName: string;
    email: string;
    password: string;
}

const loginDataCSV: LoginData[] = parse(csvData,
    {
        columns: true,
        skip_empty_lines: true,
        trim: true
    }
)

test.describe('Login Functionality', () => {
    for (const data of loginDataCSV) {//iterating through json data input file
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

