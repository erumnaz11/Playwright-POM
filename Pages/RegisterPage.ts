import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage {

    radioFemale: Locator;
    inputFirstName: Locator;
    inputLastName: Locator;
    inputEmail: Locator;
    inputPassword: Locator;
    inputConfirmPassword: Locator;
    btnRegister: Locator;
    btnregisterSuccess: Locator;

    constructor(page: Page) {
        super(page);
        this.radioFemale = page.getByRole("radio", { name: "Female", exact: true });
        //this.inputFirstName = page.getByRole("textbox", { name: "First Name", exact: true });
        this.inputFirstName = page.locator('#FirstName')
        //this.inputLastName = page.getByLabel('LastName');;
        this.inputLastName = page.locator('#LastName')
        this.inputEmail = page.locator('#Email');
        this.inputPassword = page.locator('#Password');;
        this.inputConfirmPassword = page.locator('#ConfirmPassword');;
        this.btnRegister = page.getByRole('button', { name: 'Register' });
        this.btnregisterSuccess = page.getByRole('button', { name: 'Continue' });

    }

    async selectGender(gender: string) {
        if (gender == 'Female') {
            await this.clickElement(this.radioFemale);
        }
    }

    async enterFirstName(firstName: string) {
        await this.enterText(this.inputFirstName, firstName);
    }

    async enterLastName(lastName: string) {
        await this.enterText(this.inputLastName, lastName);
    }

    async enterEmail(email: string) {
        await this.enterText(this.inputEmail, email);
    }

    async enterPassword(password: string) {
        await this.enterText(this.inputPassword, password);
    }

    async enterConfirmPassword(confirmpassword: string) {
        await this.enterText(this.inputConfirmPassword, confirmpassword);
    }

    async clickRegister() {
        await this.clickElement(this.btnRegister);
    }


}