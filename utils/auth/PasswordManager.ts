import { Page } from '@playwright/test';
import { config } from '../../config/env';

export async function unlockStore(page: Page) {

  if (!config.passwordProtected) {
    return;
  }

  await page.waitForLoadState('domcontentloaded');

  const passwordInput = page.locator('input[type="password"]');

  if (await passwordInput.count() === 0) {
    return;
  }

  await passwordInput.fill(config.password);

  await Promise.all([
    page.waitForLoadState('networkidle'),
    page.locator('button[type="submit"]').click()
  ]);

}