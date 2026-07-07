import { chromium, test } from '@playwright/test';
import { playAudit } from 'playwright-lighthouse';

import { config } from '../../config/env';
import { unlockStore } from '../../utils/auth/PasswordManager';

test('Lighthouse Audit', async () => {
  const browser = await chromium.launch({
    headless: true,
    args: ['--remote-debugging-port=9222'],
  });

  const page = await browser.newPage();

  await page.goto(config.baseUrl);

  await unlockStore(page);

  await playAudit({
    page,
    port: 9222,

    reports: {
      formats: {
        html: true,
        json: true,
      },
      directory: './reports/lighthouse',
    },
  });

  await browser.close();
});