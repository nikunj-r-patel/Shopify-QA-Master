import { test } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { config } from '../../config/env';
import { unlockStore } from '../../utils/auth/PasswordManager';

test('Homepage Audit', async ({ page }) => {

  const consoleErrors: string[] = [];
  const networkErrors: string[] = [];

  page.on('console', msg => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('response', response => {
    if (response.status() >= 400) {
      networkErrors.push(
        `${response.status()} - ${response.url()}`
      );
    }
  });

  const home = new HomePage(page);

  await home.goto(config.baseUrl);

  await unlockStore(page);

  await home.verifyHomeLoaded();
  await home.verifyLogoVisible();

  await home.takeScreenshot('homepage-audit');

  console.log('\n========== Console Errors ==========');

  if (consoleErrors.length === 0) {
    console.log('✅ No console errors found.');
  } else {
    console.log(consoleErrors);
  }

  console.log('\n========== Network Errors ==========');

  if (networkErrors.length === 0) {
    console.log('✅ No network errors found.');
  } else {
    console.log(networkErrors);
  }
});