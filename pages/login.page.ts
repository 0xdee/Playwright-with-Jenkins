import { Page } from '@playwright/test';

export class LoginPage {

  constructor(private page: Page) {}

  username = '#username';
  password = '#password';
  loginButton = 'button[type="submit"]';

  async navigate() {
    await this.page.goto('https://the-internet.herokuapp.com/login');
  }

  async login(user: string, pass: string) {
    await this.page.fill(this.username, user);
    await this.page.fill(this.password, pass);
    await this.page.click(this.loginButton);
  }

}