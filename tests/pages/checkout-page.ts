import { Locator, Page } from "@playwright/test";
import BasePage from "./base-page";

/**
 * Covers all three checkout steps (info -> overview -> complete). Kept as one
 * page object rather than three: the steps are a single linear flow with no
 * branching, so splitting further would add indirection without adding
 * clarity. A flow with real branching (e.g. multiple payment paths) would
 * earn separate page objects.
 */
export default class CheckoutPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  async fillInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.locator("#first-name").fill(firstName);
    await this.page.locator("#last-name").fill(lastName);
    await this.page.locator("#postal-code").fill(postalCode);
  }

  async continueToOverview(): Promise<void> {
    await this.page.locator("#continue").click();
  }

  get summaryItems(): Locator {
    return this.page.locator(".cart_item");
  }

  get totalLabel(): Locator {
    return this.page.locator(".summary_total_label");
  }

  async finish(): Promise<void> {
    await this.page.locator("#finish").click();
  }

  get completeHeader(): Locator {
    return this.page.locator(".complete-header");
  }
}
