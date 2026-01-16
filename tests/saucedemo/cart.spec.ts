import { test, expect } from '@playwright/test';

test('User can add an item to cart and badge updates', async ({ page }) => {

  // Setup
  await page.goto('https://www.saucedemo.com/');
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Action
  await page.locator('#add-to-cart-sauce-labs-backpack').click();

  // Verification
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});
