import { test, expect } from "../support/fixtures";
import { PASSWORD, USERS } from "../fixtures/users";

test.describe("Checkout @smoke", () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard, PASSWORD);
    await inventoryPage.addToCartBySlug("sauce-labs-backpack");
    await inventoryPage.goToCart();
  });

  test("completing checkout with valid info reaches the confirmation page", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.fillInfo("Jane", "Doe", "12345");
    await checkoutPage.continueToOverview();
    await checkoutPage.finish();

    await expect(checkoutPage.completeHeader).toHaveText("Thank you for your order!");
  });

  test("missing postal code blocks progress to the overview step", async ({
    cartPage,
    checkoutPage,
  }) => {
    await cartPage.checkout();
    await checkoutPage.fillInfo("Jane", "Doe", "");
    await checkoutPage.continueToOverview();

    await expect(checkoutPage.errorMessage).toContainText("Postal Code is required");
  });
});

test.describe("Checkout @regression", () => {
  test("cart total reflects a single item's listed price", async ({
    loginPage,
    inventoryPage,
    cartPage,
    checkoutPage,
    page,
  }) => {
    await loginPage.open();
    await loginPage.login(USERS.standard, PASSWORD);

    const priceText = await inventoryPage
      .itemCard("sauce-labs-backpack")
      .locator(".inventory_item_price")
      .textContent();
    const price = parseFloat((priceText ?? "$0").replace("$", ""));

    await inventoryPage.addToCartBySlug("sauce-labs-backpack");
    await inventoryPage.goToCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo("Jane", "Doe", "12345");
    await checkoutPage.continueToOverview();

    const subtotalText = await page.locator(".summary_subtotal_label").textContent();
    const subtotal = parseFloat((subtotalText ?? "").replace("Item total: $", ""));

    expect(subtotal).toBeCloseTo(price, 2);
  });
});
