import { test, expect } from '@playwright/test';

test.describe('TodoMVC Capstone', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc/');
  });

  test('Add a todo item', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Buy milk');
    await input.press('Enter');

    await expect(page.getByTestId('todo-title')).toContainText(['Buy milk']);
  });

  test('Do not add empty todo (negative test)', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.press('Enter');

    // There should be no todo items
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('Mark a todo as completed', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');
    await input.fill('Walk the dog');
    await input.press('Enter');

    // Toggle complete
    await page.getByTestId('todo-item').first().getByRole('checkbox').check();

    // Verify it has "completed" class/state
    await expect(page.getByTestId('todo-item').first()).toHaveClass(/completed/);
  });

  test('Filter: Active vs Completed', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');

    // Add two items
    await input.fill('Task A');
    await input.press('Enter');
    await input.fill('Task B');
    await input.press('Enter');

    // Complete the first task
    await page.getByTestId('todo-item').nth(0).getByRole('checkbox').check();

    // Click "Active" filter -> should show only Task B
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page.getByTestId('todo-title')).toContainText(['Task B']);
    await expect(page.getByTestId('todo-title')).not.toContainText(['Task A']);

    // Click "Completed" filter -> should show only Task A
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page.getByTestId('todo-title')).toContainText(['Task A']);
    await expect(page.getByTestId('todo-title')).not.toContainText(['Task B']);
  });

  test('Clear completed removes completed items', async ({ page }) => {
    const input = page.getByPlaceholder('What needs to be done?');

    await input.fill('Task 1');
    await input.press('Enter');
    await input.fill('Task 2');
    await input.press('Enter');

    // Complete Task 1
    await page.getByTestId('todo-item').nth(0).getByRole('checkbox').check();

    // Clear completed
    await page.getByRole('button', { name: 'Clear completed' }).click();

    // Only Task 2 remains
    await expect(page.getByTestId('todo-title')).toContainText(['Task 2']);
    await expect(page.getByTestId('todo-title')).not.toContainText(['Task 1']);
  });
});
