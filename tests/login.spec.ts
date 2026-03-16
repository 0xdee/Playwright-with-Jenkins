import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

test('valid login', async ({ page }) => {

  const loginPage = new LoginPage(page);

  await loginPage.navigate();
  await loginPage.login('tomsmith', 'SuperSecretPassword!');

  await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

});