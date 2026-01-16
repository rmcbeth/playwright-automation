import { Page, expect } from '@playwright/test';

export async function login(page: Page) {
  await page.goto('https://www.saucedemo.com/');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();

  // Assertion inside helper = guarantees login worked
  await expect(page).toHaveURL(/inventory\.html/);
}

export async function logout(page: Page) {
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();

  // Assertion inside helper = guarantees logout worked
  await expect(page.locator('#login-button')).toBeVisible();
}
