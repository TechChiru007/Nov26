import { test, expect } from '@playwright/test';

test('Verify Title', async ({ page }) => {
  await page.goto('https://google.com');
  await expect(page).toHaveTitle('Google');
});