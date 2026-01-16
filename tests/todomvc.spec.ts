import { test, expect } from '@playwright/test';

test('User can add a todo item', async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc/');

  const input = page.getByPlaceholder('What needs to be done?');
  await input.fill('Buy milk');
  await input.press('Enter');

  await expect(page.getByText('Buy milk')).toBeVisible();
});
