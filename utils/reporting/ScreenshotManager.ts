import fs from 'fs';
import path from 'path';
import { Page } from '@playwright/test';

export class ScreenshotManager {
  static async capture(
    page: Page,
    testName: string,
    viewport: string,
    browser?: string
  ) {
    const folder = 'reports/screenshots';

    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    const fileName = browser
      ? `${browser}-${testName}-${viewport}.png`
      : `${testName}-${viewport}.png`;

    await page.screenshot({
      path: path.join(folder, fileName),
      fullPage: true
    });
  }
}