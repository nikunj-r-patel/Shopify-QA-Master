import { Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

import { ReportManager } from '../reporting/ReportManager';

export class Accessibility {

  constructor(private page: Page) { }

  async run() {
    return await new AxeBuilder({
      page: this.page
    }).analyze();
  }

  async save(results: any, fileName: string) {

    ReportManager.ensureFolders();

    ReportManager.writeJson(
      ReportManager.accessibility(fileName),
      results
    );

  }

}