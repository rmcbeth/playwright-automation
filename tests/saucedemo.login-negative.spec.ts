import { test, expect } from '@playwright/test';

test('SauceDemo: invalid login shows an error', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('wrong_password');
  await page.locator('#login-button').click();

  const errorBox = page.locator('[data-test="error"]');
  await expect(errorBox).toBeVisible();
  await expect(errorBox).toContainText('Username and password do not match');
});
