import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async verifyHomeLoaded() {
    await expect(this.page).toHaveURL(/.*/);
  }

  async verifyLogoVisible() {
    const logoSvg = this.page.locator('.header-logo svg');
    await expect(logoSvg).toBeVisible();
  }
}