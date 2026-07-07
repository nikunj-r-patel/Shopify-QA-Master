
import { HomePage } from '../../pages/HomePage';
import { ReportManager } from '../reporting/ReportManager';
import { Viewport } from '../../types/Viewport';

export class AuditRunner {

  constructor(
    private home: HomePage
  ) { }

  async run(
  viewport: Viewport,
  browserName: string
) {

    await this.home.verifyHomeLoaded();

    await this.home.verifyLogoVisible();

    const horizontalScroll =
      await this.home.checkHorizontalScroll();

    const brokenLinks =
      await this.home.checkBrokenLinks();

    const metrics =
      await this.home.collectMetrics();

    ReportManager.ensureFolders();

    ReportManager.writeJson(
      ReportManager.audit(`audit-${viewport.name}`),
      {
        viewport: viewport.name,
        width: viewport.width,
        height: viewport.height,
        horizontalScroll,
        brokenLinks: brokenLinks.length,
        ...metrics
      }
    );

    await this.home.takeScreenshot(

      `${browserName}-${viewport.name}-${viewport.width}x${viewport.height}`

    );

    return {

      horizontalScroll,

      brokenLinks,

      metrics

    };

  }

}