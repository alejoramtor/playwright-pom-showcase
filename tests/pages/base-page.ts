import { Page } from "@playwright/test";

/**
 * Shared behavior every page object needs. Concrete pages extend this rather
 * than duplicating a `page` field + boilerplate constructor.
 */
export default abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async goto(path: string = "/"): Promise<void> {
    await this.page.goto(path);
  }

  get url(): string {
    return this.page.url();
  }
}
