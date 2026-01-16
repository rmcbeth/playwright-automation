import { test, expect } from '@playwright/test';

test('SauceDemo: add item to cart updates cart badge', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
await page.pause();
  // Login
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Add one item
  await page.locator('#add-to-cart-sauce-labs-backpack').click();
  await page.pause();

  // Verify cart badge shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
  await page.pause();
});
