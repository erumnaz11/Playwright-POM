import { test, expect } from '@playwright/test';
import { HomePage } from '../Pages/HomePage';

test.describe('Demo workshop', () => {
    test('Verify HomePage navigation', async ({ page }) => {
        const homePage = new HomePage(page);
        await homePage.navigateToHomePage();
        await expect(page).toHaveURL('/');
        await expect(homePage.registerLink).toBeVisible();
        await expect(homePage.loginLink).toBeVisible();

    })

})