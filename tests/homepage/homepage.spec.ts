import { test } from '@playwright/test';

import { HomePage } from '../../pages/HomePage';
import { config } from '../../config/env';
import { viewports } from '../../config/viewports';

import { unlockStore } from '../../utils/auth/PasswordManager';
import { AuditRunner } from '../../utils/audit/AuditRunner';

for (const viewport of viewports) {

  test(`Homepage Audit - ${viewport.name}`, async ({ page, browserName }) => {

    test.setTimeout(180000);

    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height
    });

    const home = new HomePage(page);

    await home.goto(config.baseUrl);

    await unlockStore(page);

    const audit = new AuditRunner(home);

    const result = await audit.run(
      viewport,
      browserName
    );

    if (result.horizontalScroll) {
      console.log(
        `❌ Horizontal scroll detected on ${viewport.name}`
      );
    }

    if (result.brokenLinks.length > 0) {
      console.log(
        `❌ Broken links found: ${result.brokenLinks.length}`
      );
    }

  });

}