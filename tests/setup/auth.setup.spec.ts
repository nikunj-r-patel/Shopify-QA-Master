import { test, expect } from '@playwright/test';

import { config } from '../../config/env';

test('Shopify Authentication', async ({ page }) => {

  await page.goto(config.baseUrl, {
    waitUntil: 'domcontentloaded'
  });

  const passwordInput = page.locator('input[type="password"]');

  if (await passwordInput.count()) {

    await passwordInput.fill(config.password);

    await page.getByRole('button', {
      name: /enter/i
    }).click();

    await page.waitForLoadState('networkidle');
  }

  await expect(page.locator('body')).toBeVisible();

  await page.context().storageState({
    path: 'playwright/.auth/shopify.json'
  });

});