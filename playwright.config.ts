import { defineConfig, devices } from "@playwright/test";

/**
 * Single-project config: this is a portfolio-scale suite (one target site,
 * one browser matrix), so there's no need for the domain-per-project
 * pattern that a real multi-service app would use. See cicd-docker-showcase
 * for how sharding/parallelism is layered on top of a config like this one.
 */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [["html", { outputFolder: "reports/playwright-html", open: "never" }], ["list"]],
  use: {
    baseURL: "https://www.saucedemo.com",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
