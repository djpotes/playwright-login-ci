import { test, expect } from '@playwright/test';

const username = process.env.LOGIN_USER || 'tomsmith';
const password = process.env.LOGIN_PASSWORD || 'SuperSecretPassword!';

test.describe('Login en The Internet', () => {
  test('inicia sesión con credenciales válidas', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#username').fill(username);
    await page.locator('#password').fill(password);
    await page.getByRole('button', { name: /login/i }).click();

    await expect(page).toHaveURL(/\/secure/);
    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');

    await page.getByRole('link', { name: /logout/i }).click();
    await expect(page).toHaveURL(/\/login/);
    await expect(page.locator('#flash')).toContainText('You logged out of the secure area!');
  });

  test('muestra error con contraseña inválida', async ({ page }) => {
    await page.goto('/login');

    await page.locator('#username').fill(username);
    await page.locator('#password').fill('ClaveIncorrecta123');
    await page.getByRole('button', { name: /login/i }).click();

    await expect(page.locator('#flash')).toContainText('Your password is invalid!');
  });
});