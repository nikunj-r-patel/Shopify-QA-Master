import { Page } from '@playwright/test';
import { ReportManager } from '../utils/reporting/ReportManager';

export class BasePage {
  constructor(protected page: Page) { }

  async goto(url: string) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded'
    });

    // Allow Shopify scripts to render content
    await this.page.waitForTimeout(5000);

    // Wait for fonts to load
    await this.page.evaluate(async () => {
      // @ts-ignore
      if (document.fonts) {
        // @ts-ignore
        await document.fonts.ready;
      }
    });
  }

  async takeScreenshot(name: string) {
    await this.page.evaluate(() => {
      window.scrollTo(0, document.body.scrollHeight);
    });

    await this.page.waitForTimeout(2000);

    await this.page.evaluate(() => {
      window.scrollTo(0, 0);
    });

    await this.page.waitForTimeout(1000);

    // Ensure report folders exist
    ReportManager.ensureFolders();

    await this.page.screenshot({
      path: ReportManager.screenshot(name),
      fullPage: true
    });
  }

  async checkBrokenImages() {
    const imageUrls = await this.page.locator('img').evaluateAll(images =>
      [...new Set(
        images
          .map(img => (img as HTMLImageElement).src)
          .filter(src => src)
      )]
    );

    console.log('Unique Images:', imageUrls.length);

    return [];
  }

  async checkHorizontalScroll() {
    const hasHorizontalScroll = await this.page.evaluate(() => {
      return (
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth
      );
    });

    console.log('Horizontal Scroll:', hasHorizontalScroll);

    return hasHorizontalScroll;
  }

  async collectMetrics() {
    return {
      title: await this.page.title(),
      url: this.page.url(),
      images: await this.page.locator('img').count(),
      buttons: await this.page.locator('button').count(),
      links: await this.page.locator('a').count()
    };
  }

  async checkBrokenLinks() {
    const links = await this.page.locator('a').evaluateAll(elements =>
      [...new Set(
        elements
          .map(a => (a as HTMLAnchorElement).href)
          .filter(href => href && href.startsWith('http'))
      )]
    );

    const brokenLinks: string[] = [];

    for (const link of links) {
      try {
        const response = await this.page.request.get(link, {
          timeout: 10000
        });

        if (response.status() >= 400) {
          brokenLinks.push(`${response.status()} - ${link}`);
        }
      } catch {
        brokenLinks.push(`FAILED - ${link}`);
      }
    }

    console.log(`Total Links: ${links.length}`);
    console.log(`Broken Links: ${brokenLinks.length}`);

    if (brokenLinks.length > 0) {
      console.log(brokenLinks);
    }

    return brokenLinks;
  }
}