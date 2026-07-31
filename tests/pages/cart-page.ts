import { Locator, Page } from "@playwright/test";
import BasePage from "./base-page";

export default class CartPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get cartItems(): Locator {
    return this.page.locator(".cart_item");
  }

  get checkoutButton(): Locator {
    return this.page.locator("#checkout");
  }

  get continueShoppingButton(): Locator {
    return this.page.locator("#continue-shopping");
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
