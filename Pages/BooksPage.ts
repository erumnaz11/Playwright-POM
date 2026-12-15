// import {Page, Locator} from '@playwright/test'
// import {BasePage} from './BasePage'

// export class ProductPage extends BasePage{
// import { test, expect } from '@playwright/test';

// test('test', async ({ page }) => {
//   await page.goto('https://demowebshop.tricentis.com/');
//   await page.getByRole('link', { name: 'Log in' }).click();
//   await page.getByRole('textbox', { name: 'Email:' }).click();
//   await page.getByRole('textbox', { name: 'Email:' }).fill('nazerum38@gmail.com');
//   await page.getByRole('textbox', { name: 'Password:' }).click();
//   await page.getByRole('textbox', { name: 'Password:' }).fill('Password@123');
//   await page.getByRole('button', { name: 'Log in' }).click();
//   await page.getByRole('link', { name: 'Books' }).first().click();
//   await page.getByRole('link', { name: 'Computers' }).first().click();
//   await page.getByRole('link', { name: 'Computers' }).first().click();
//   await page.getByRole('link', { name: 'Books' }).first().click();
//   await page.locator('#products-orderby').selectOption('https://demowebshop.tricentis.com/books?orderby=5');
//   await page.goto('https://demowebshop.tricentis.com/books?orderby=5');
//   await page.locator('#products-pagesize').selectOption('https://demowebshop.tricentis.com/books?orderby=5&pagesize=12');
//   await page.goto('https://demowebshop.tricentis.com/books?orderby=5&pagesize=12');
//   await page.getByRole('link', { name: 'Under' }).click();
//   await page.getByRole('link', { name: 'Picture of Computing and' }).click();
//   await page.getByRole('textbox', { name: 'Qty:' }).click();
//   await page.getByRole('textbox', { name: 'Qty:' }).fill('2');
//   await page.locator('#add-to-cart-button-13').click();
//   await page.getByRole('link', { name: 'Shopping cart (8)' }).click();
//   await page.getByRole('row', { name: 'Picture of Computing and' }).getByRole('checkbox').check();
//   await page.locator('#termsofservice').check();
//   await page.getByRole('button', { name: 'Checkout' }).click();
// });
// }