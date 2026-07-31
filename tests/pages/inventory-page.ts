import { Locator, Page } from "@playwright/test";
import BasePage from "./base-page";

export type SortOrder = "az" | "za" | "lohi" | "hilo";

export default class InventoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  get title(): Locator {
    return this.page.locator(".title");
  }

  get items(): Locator {
    return this.page.locator(".inventory_item");
  }

  get itemNames(): Locator {
    return this.page.locator(".inventory_item_name");
  }

  get cartBadge(): Locator {
    return this.page.locator(".shopping_cart_badge");
  }

  get cartLink(): Locator {
    return this.page.locator(".shopping_cart_link");
  }

  private itemBySlug(slug: string): Locator {
    return this.page.locator(".inventory_item", {
      has: this.page.locator(`[data-test="add-to-cart-${slug}"]`),
    });
  }

  async addToCartBySlug(slug: string): Promise<void> {
    await this.page.locator(`[data-test="add-to-cart-${slug}"]`).click();
  }

  async removeFromCartBySlug(slug: string): Promise<void> {
    await this.page.locator(`[data-test="remove-${slug}"]`).click();
  }

  async sortBy(order: SortOrder): Promise<void> {
    await this.page.locator('[data-test="product-sort-container"]').selectOption(order);
  }

  async goToCart(): Promise<void> {
    await this.cartLink.click();
  }

  /** Exposed for tests that assert on relative item ordering after a sort. */
  itemCard(slug: string): Locator {
    return this.itemBySlug(slug);
  }
}
