import { test } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { Accessibility } from '../../utils/accessibility/Accessibility';

import { config } from '../../config/env';
import { unlockStore } from '../../utils/auth/PasswordManager';

test('Homepage Accessibility Audit', async ({ page }) => {

  const home = new HomePage(page);

  await home.goto(config.baseUrl);

  await unlockStore(page);

  const accessibility = new Accessibility(page);

  const results = await accessibility.run();

  console.log(
    `Accessibility Violations: ${results.violations.length}`
  );

  await accessibility.save(
    results,
    'homepage'
  );

});