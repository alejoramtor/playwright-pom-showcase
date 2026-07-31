import { test as base } from "@playwright/test";
import LoginPage from "../pages/login-page";
import InventoryPage from "../pages/inventory-page";
import CartPage from "../pages/cart-page";
import CheckoutPage from "../pages/checkout-page";

/**
 * Custom fixture that wires up each page object once per test instead of
 * every spec instantiating `new LoginPage(page)` by hand. Keeps specs
 * focused on behavior, not object construction.
 */
type Pages = {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  cartPage: CartPage;
  checkoutPage: CheckoutPage;
};

export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  inventoryPage: async ({ page }, use) => use(new InventoryPage(page)),
  cartPage: async ({ page }, use) => use(new CartPage(page)),
  checkoutPage: async ({ page }, use) => use(new CheckoutPage(page)),
});

export { expect } from "@playwright/test";
