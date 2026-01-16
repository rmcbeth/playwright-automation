import { test, expect } from '@playwright/test';
import { login, logout } from '../helpers/auth';

test('User can login successfully', async ({ page }) => {
  await login(page);
  await expect(page.locator('.title')).toHaveText('Products');
});

test('User can logout successfully', async ({ page }) => {
  await login(page);
  await logout(page);
});
