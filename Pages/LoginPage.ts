import { Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage';
export class LoginPage extends BasePage {

    readonly inputEmail: Locator;
    readonly inputPassword: Locator;
    readonly btnLogin: Locator;
    readonly btnLogout: Locator;

    constructor(page: Page) {
        super(page);
        this.inputEmail = page.getByRole('textbox', { name: 'Email' });
        this.inputPassword = page.getByRole('textbox', { name: 'Password' })
        this.btnLogin = page.getByRole('button', { name: 'Log in' });
        this.btnLogout = page.getByRole('link', { name: 'Log out' })
    }

    async clickLogin() {
        await this.clickElement(this.btnLogin);
    }

    async login(email: string, password: string) {
        await this.enterText(this.inputEmail, email);
        await this.enterText(this.inputPassword, password);
        await this.clickElement(this.btnLogin);
    }

    async logOut() {
        await this.clickElement(this.btnLogout);
    }



}