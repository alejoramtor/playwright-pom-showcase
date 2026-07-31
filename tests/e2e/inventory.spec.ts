import { test, expect } from "../support/fixtures";
import { PASSWORD, USERS } from "../fixtures/users";

test.describe("Inventory @regression", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard, PASSWORD);
  });

  test("lists all six catalog items", async ({ inventoryPage }) => {
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test("sorting by price low-to-high orders items ascending", async ({ inventoryPage }) => {
    await inventoryPage.sortBy("lohi");
    const prices = await inventoryPage.items.locator(".inventory_item_price").allTextContents();
    const numericPrices = prices.map((p) => parseFloat(p.replace("$", "")));
    const sorted = [...numericPrices].sort((a, b) => a - b);
    expect(numericPrices).toEqual(sorted);
  });

  test("adding an item updates the cart badge", async ({ inventoryPage }) => {
    await inventoryPage.addToCartBySlug("sauce-labs-backpack");
    await expect(inventoryPage.cartBadge).toHaveText("1");
  });

  test("adding two items and removing one leaves the badge at one", async ({ inventoryPage }) => {
    await inventoryPage.addToCartBySlug("sauce-labs-backpack");
    await inventoryPage.addToCartBySlug("sauce-labs-bike-light");
    await expect(inventoryPage.cartBadge).toHaveText("2");

    await inventoryPage.removeFromCartBySlug("sauce-labs-bike-light");
    await expect(inventoryPage.cartBadge).toHaveText("1");
  });
});
