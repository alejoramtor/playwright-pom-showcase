import { test, expect } from "../support/fixtures";
import { PASSWORD, USERS } from "../fixtures/users";

test.describe("Login @smoke", () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test("standard user logs in and lands on the products page", async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.login(USERS.standard, PASSWORD);
    await expect(inventoryPage.title).toHaveText("Products");
  });

  test("locked out user is rejected with the lockout message", async ({ loginPage }) => {
    await loginPage.login(USERS.lockedOut, PASSWORD);
    await expect(loginPage.errorMessage).toContainText("locked out");
  });

  test("wrong password is rejected", async ({ loginPage }) => {
    await loginPage.login(USERS.standard, "not-the-password");
    await expect(loginPage.errorMessage).toContainText("do not match any user");
  });

  test("empty username is rejected", async ({ loginPage }) => {
    await loginPage.login("", PASSWORD);
    await expect(loginPage.errorMessage).toContainText("Username is required");
  });
});
