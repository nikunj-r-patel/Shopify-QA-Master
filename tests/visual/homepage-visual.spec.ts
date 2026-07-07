import { test, expect } from '@playwright/test';

test('Homepage Visual Test', async ({ page }) => {
  test.setTimeout(120000);

  await page.goto('https://elmore-oil-aus.myshopify.com');

  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(5000);

  await expect(page).toHaveScreenshot('homepage.png', {
    fullPage: true,
    animations: 'disabled',
    maxDiffPixelRatio: 0.03
  });
});