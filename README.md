# playwright-pom-showcase

A small, complete Page Object Model (POM) framework built with **Playwright + TypeScript**,
run against the public demo site [saucedemo.com](https://www.saucedemo.com). It's a portfolio
piece: a compact, from-scratch example of the architecture patterns used in production E2E
suites, without any employer or client-specific code.

## Why this exists

Most POM tutorials show a single login test. This repo shows the *shape* of a real framework
at a small scale: layered page objects, a shared fixture layer, a tagging convention for
CI-style filtering, and a config that documents its own decisions — the same habits that make
a 500-spec suite maintainable also make a 10-spec one worth looking at.

## Architecture

```
tests/
  e2e/               # Specs, grouped by feature (login, inventory, checkout)
  pages/              # Page objects: one class per screen, extending BasePage
  fixtures/           # Static test data (demo user accounts)
  support/            # Custom Playwright test fixture that wires up page objects
playwright.config.ts  # Single-project Chromium config
```

**Page objects** (`tests/pages/`) wrap locators and user actions, never assertions — specs own
the assertions, page objects own "how do I interact with this screen."

```ts
export default class LoginPage extends BasePage {
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
```

**Fixtures** (`tests/support/fixtures.ts`) extend Playwright's base `test` so specs never
construct page objects by hand:

```ts
export const test = base.extend<Pages>({
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  // ...
});
```

```ts
test("standard user logs in", async ({ loginPage, inventoryPage }) => {
  await loginPage.open();
  await loginPage.login(USERS.standard, PASSWORD);
  await expect(inventoryPage.title).toHaveText("Products");
});
```

**Tagging**: every `test.describe` carries `@smoke` or `@regression` in its title, matching the
`--grep` convention CI would use to run a fast subset vs. the full suite.

## Running it

```bash
npm install
npx playwright install chromium

npm test                 # everything
npm run test:smoke       # --grep @smoke
npm run test:regression  # --grep @regression
npm run test:ui          # interactive UI mode
npm run report           # open the last HTML report
```

11 specs, ~8s total, 0 flakiness observed across repeated runs — saucedemo.com is a stable,
purpose-built QA sandbox with no shared-state concerns (unlike a real staging environment),
so this suite runs fully parallel with no data cleanup step.

## What's deliberately simple here

- **One target, one browser project.** A real multi-service app config (domain-per-project,
  browser matrix, sharding) is out of scope for this repo — see
  [`cicd-docker-showcase`](../cicd-docker-showcase) for that layer.
- **No backend test-data seeding.** saucedemo.com's accounts are fixed and public; a real
  suite would provision data via API/DB calls in `beforeAll` instead of relying on fixtures
  that already exist.
- **Single flat checkout page object** instead of one-per-step, since the flow is linear with
  no branching — see the comment in `checkout-page.ts` for the reasoning.

## Stack

- [Playwright](https://playwright.dev/) + TypeScript
- ESLint (`eslint-plugin-playwright`) + Prettier
