import { Locator, Page } from "@playwright/test";
import BasePage from "./base-page";

export default class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  private get usernameInput(): Locator {
    return this.page.locator("#user-name");
  }

  private get passwordInput(): Locator {
    return this.page.locator("#password");
  }

  private get submitButton(): Locator {
    return this.page.locator("#login-button");
  }

  get errorMessage(): Locator {
    return this.page.locator('[data-test="error"]');
  }

  async open(): Promise<void> {
    await this.goto("/");
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}
