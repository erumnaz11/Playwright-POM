import { Page, Locator } from '@playwright/test';
export class BasePage {


    //Browser Page
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }
    //Navigate to application
    async navigate(url: string) {
        await this.page.goto(url);
    }

    //click element

    async clickElement(locator: Locator) {
        await locator.click();
    }

    //Enter text
    async enterText(locator: Locator, value: string) {
        await locator.fill(value);
    }

    //get text
    async getElementText(locator: Locator) {
        return await locator.innerText();
    }

    //verify element visibility
    async isElementVisible(locator: Locator) {
        return await locator.isVisible();

    }
}