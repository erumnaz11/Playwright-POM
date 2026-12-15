import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ShoppingCart extends BasePage {

    readonly linkShoppingCart: Locator;

    constructor(page: Page) {
        super(page);
        this.linkShoppingCart = page.getByRole('link', { name: 'Shopping cart' });

    }
}